package uts.sdk.modules.maplibreMap

import android.content.Context
import android.graphics.Color
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.widget.FrameLayout
import android.widget.TextView
import org.json.JSONObject

/**
 * Keeps the component mountable on the HBuilderX standard debug base, which
 * does not contain third-party SDK Java classes, resources or native libraries.
 * This is explicitly a diagnostic placeholder, never a simulated map.
 */
class NativeMapHost(context: Context) : FrameLayout(context) {
    private var renderer: NativeMap? = null
    private var unavailableReason: String? = null
    @Volatile private var disposed = false
    private val mainHandler = Handler(Looper.getMainLooper())
    private fun isMain(): Boolean = Looper.myLooper() == Looper.getMainLooper()
    private fun onMain(action: () -> Unit) { if (isMain()) action() else mainHandler.post { action() } }
    private var eventListener: ((String, String) -> Unit)? = null

    init {
        try {
            // Probe without initialization. Do not touch NativeMap when SDK classes are absent.
            Class.forName("org.maplibre.android.maps.MapView", false, javaClass.classLoader)
            val view = NativeMap(context)
            renderer = view
            addView(view, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        } catch (failure: ClassNotFoundException) {
            showUnavailable()
        } catch (failure: LinkageError) {
            showUnavailable()
        }
    }

    private fun showUnavailable() {
        unavailableReason = "MapLibre Native SDK is not available in this runtime. Use a custom base for real map rendering."
        val label = TextView(context).apply {
            text = "MapLibre Native 未加载\n当前基座可调试页面，但不支持地图渲染\n实际地图需要包含 SDK 的自定义基座"
            gravity = Gravity.CENTER
            setTextColor(Color.rgb(55, 65, 81))
            setBackgroundColor(Color.rgb(241, 245, 249))
            textSize = 14f
            setPadding(16, 16, 16, 16)
        }
        addView(label, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
    }

    fun setEventListener(callback: (String, String) -> Unit) = onMain {
        if (disposed) return@onMain
        eventListener = callback
        val reason = unavailableReason
        if (reason != null) {
            callback("error", JSONObject().put("code", "SDK_UNAVAILABLE").put("message", reason).toString())
        } else {
            renderer?.setEventListener(callback)
        }
    }

    fun setMapStyle(url: String) = onMain { if (!disposed) renderer?.setMapStyle(url) }
    fun setMapStyleJSON(json: String) = onMain { if (!disposed) renderer?.setMapStyleJSON(json) }
    fun setMapCamera(lng: Double, lat: Double, zoom: Double) = onMain { if (!disposed) renderer?.setMapCamera(lng, lat, zoom) }

    // Keep raw SDK types out of this fallback host's JVM signatures.
    fun nativeMapObject(): Any? = if (disposed || !isMain()) null else renderer?.nativeMapObject()
    fun nativeMapViewObject(): Any? = if (disposed || !isMain()) null else renderer?.nativeMapViewObject()

    fun execute(command: String, args: String): String {
        if (!isMain()) return """{"ok":false,"code":"WRONG_THREAD","message":"Use executeAsync from the JS bridge"}"""
        if (disposed) return """{"ok":false,"code":"MAP_DISPOSED","message":"Map was disposed"}"""
        return renderer?.execute(command,args)
            ?: """{"ok":false,"code":"SDK_UNAVAILABLE","message":"Use a custom debug base"}"""
    }

    fun executeAsync(command: String, args: String, requestId: String) = onMain {
        if (disposed) return@onMain
        val response = JSONObject(execute(command,args))
        eventListener?.invoke("commandresult",JSONObject().put("requestId",requestId).put("response",response).toString())
    }

    // Named API keeps JSON transport internal; always post nvue requests so the caller
    // receives its correlation ID before commandresult is emitted.
    fun executeDirect(command: String, args: String): String = try {
        execute(command, DirectMapArguments.normalize(command, args))
    } catch (failure: Exception) {
        JSONObject().put("ok", false).put("code", "INVALID_ARGUMENT").put("message", failure.message ?: "Invalid arguments").toString()
    }

    fun executeDirectAsync(command: String, args: String): String {
        val requestId = java.util.UUID.randomUUID().toString()
        mainHandler.post {
            if (!disposed) {
                val response = JSONObject(executeDirect(command, args))
                eventListener?.invoke("commandresult", JSONObject().put("requestId", requestId).put("response", response).toString())
            }
        }
        return requestId
    }


    fun dispose() = onMain {
        if (disposed) return@onMain
        disposed = true
        renderer?.dispose()
        renderer = null
        eventListener = null
        removeAllViews()
    }
}
