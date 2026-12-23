package uts.sdk.modules.maplibreMap

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.widget.FrameLayout
import org.json.JSONArray
import org.json.JSONObject
import java.util.UUID

/**
 * The SDK is probed once per mounted map, with no direct SDK types in public JVM signatures.
 * A standard HBuilder base hosts the embedded Web renderer; SDK bases use Native rendering.
 */
class NativeMapHost(context: Context) : FrameLayout(context) {
    private var renderer: NativeMap? = null
    private var fallback: NativeMapWebFallback? = null
    @Volatile private var disposed = false
    private val mainHandler = Handler(Looper.getMainLooper())
    private fun isMain(): Boolean = Looper.myLooper() == Looper.getMainLooper()
    private fun onMain(action: () -> Unit) { if (isMain()) action() else mainHandler.post { action() } }
    private var eventListener: ((String, String) -> Unit)? = null

    init {
        try {
            Class.forName("org.maplibre.android.maps.MapView", false, javaClass.classLoader)
            val view = NativeMap(context)
            renderer = view
            addView(view, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        } catch (failure: ClassNotFoundException) {
            useWeb()
        } catch (failure: LinkageError) {
            useWeb()
        }
    }

    private fun useWeb() {
        val view=NativeMapWebFallback(context){type,json->if(!disposed)eventListener?.invoke(type,json)}
        fallback=view
        addView(view,LayoutParams(LayoutParams.MATCH_PARENT,LayoutParams.MATCH_PARENT))
    }

    private fun backend()=if(renderer!=null)"native" else "web"
    fun isNativeBackend(): Boolean = !disposed && renderer!=null
    private fun ok(data:Any)=JSONObject().put("ok",true).put("data",data).toString()
    private fun error(code:String,message:String)=NativeMapWebFallback.error(code,message)

    fun setEventListener(callback: (String, String) -> Unit) = onMain {
        if (disposed) return@onMain
        eventListener = callback
        renderer?.setEventListener(callback)
        mainHandler.post {
            if(!disposed)callback("backendchange",JSONObject().put("backend",backend()).toString())
        }
    }

    fun setMapStyle(url: String) = onMain { if (!disposed) {renderer?.setMapStyle(url);fallback?.setMapStyle(url)} }
    fun setMapStyleJSON(json: String) = onMain { if (!disposed) {renderer?.setMapStyleJSON(json);fallback?.setMapStyleJSON(json)} }
    fun setMapCamera(lng: Double, lat: Double, zoom: Double) = onMain {
        if (!disposed&&lng.isFinite()&&lat.isFinite()&&zoom.isFinite()) {renderer?.setMapCamera(lng,lat,zoom);fallback?.setMapCamera(lng,lat,zoom)}
    }

    fun nativeMapObject(): Any? = if (disposed || !isMain()) null else renderer?.nativeMapObject()
    fun nativeMapViewObject(): Any? = if (disposed || !isMain()) null else renderer?.nativeMapViewObject()

    fun execute(command: String, args: String): String {
        if (!isMain()) return error("WRONG_THREAD","Use asynchronous map API")
        if (disposed) return error("MAP_DISPOSED","Map was disposed")
        if(command=="getBackend")return ok(backend())
        return renderer?.execute(command,args)
            ?: error("ASYNC_REQUIRED","Web renderer runs asynchronously; use getPortableMap() or nvue named methods")
    }

    fun executeDirect(command: String, args: String): String = try {
        execute(command, DirectMapArguments.normalize(command, args))
    } catch (failure: Exception) {
        error("INVALID_ARGUMENT",failure.message ?: "Invalid arguments")
    }

    /** Both renderer types share the same named, promise/callback outcome contract. */
    fun executePortable(command:String,args:String,callback:(String)->Unit) = onMain {
        if(disposed){callback(error("MAP_DISPOSED","Map was disposed"));return@onMain}
        val web=fallback
        if(command=="getBackend"){callback(ok(backend()));return@onMain}
        if(web!=null){web.execute(command,args,true,callback);return@onMain}
        try{
            val a=JSONObject(args)
            when(command){
                "getCapabilities"->callback(ok(JSONObject().put("backend","native").put("supported",JSONArray(PortableCapabilities.methods)).put("unsupported",JSONArray())))
                "setStyle"->{val url=a.getString("url");require(url.isNotBlank());setMapStyle(url);callback(ok(true))}
                "setStyleObject"->{val s=a.getJSONObject("style");require(s.optInt("version")==8&&s.optJSONObject("sources")!=null&&s.optJSONArray("layers")!=null);setMapStyleJSON(s.toString());callback(ok(true))}
                "setCamera"->{val lng=a.getDouble("lng");val lat=a.getDouble("lat");val zoom=a.getDouble("zoom");require(lng.isFinite()&&lat.isFinite()&&zoom.isFinite());setMapCamera(lng,lat,zoom);callback(ok(true))}
                else->callback(executeDirect(command,args))
            }
        }catch(failure:Exception){callback(error("INVALID_ARGUMENT",failure.message?:"Invalid arguments"))}
    }

    private fun emitResult(requestId:String,response:String){
        if(!disposed)eventListener?.invoke("commandresult",JSONObject().put("requestId",requestId).put("response",JSONObject(response)).toString())
    }

    fun executeAsync(command: String, args: String, requestId: String) {
        mainHandler.post {
            if(disposed)return@post
            val web=fallback
            if(web!=null)web.execute(command,args,false){emitResult(requestId,it)}
            else emitResult(requestId,execute(command,args))
        }
    }

    // Always post nvue requests before their callback; the caller receives the correlation ID first.
    fun executeDirectAsync(command: String, args: String): String {
        val requestId=UUID.randomUUID().toString()
        mainHandler.post { if(!disposed) executePortable(command,args){emitResult(requestId,it)} }
        return requestId
    }

    fun dispose() = onMain {
        if (disposed) return@onMain
        disposed = true
        renderer?.dispose()
        fallback?.dispose()
        renderer = null
        fallback = null
        eventListener = null
        removeAllViews()
    }
}
