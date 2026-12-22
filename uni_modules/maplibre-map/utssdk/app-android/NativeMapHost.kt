package uts.sdk.modules.maplibreMap

import android.content.Context
import android.graphics.Color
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
    private var disposed = false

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

    fun setEventListener(callback: (String, String) -> Unit) {
        if (disposed) return
        val reason = unavailableReason
        if (reason != null) {
            callback("error", JSONObject().put("code", "SDK_UNAVAILABLE").put("message", reason).toString())
        } else {
            renderer?.setEventListener(callback)
        }
    }

    fun setMapStyle(url: String) { renderer?.setMapStyle(url) }
    fun setMapStyleJSON(json: String) { renderer?.setMapStyleJSON(json) }
    fun setMapCamera(lng: Double, lat: Double, zoom: Double) { renderer?.setMapCamera(lng, lat, zoom) }

    fun dispose() {
        if (disposed) return
        disposed = true
        renderer?.dispose()
        renderer = null
        removeAllViews()
    }
}
