package uts.sdk.modules.maplibreMap

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.webkit.GeolocationPermissions
import android.webkit.WebChromeClient
import android.graphics.Color
import android.os.Handler
import android.os.Looper
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebSettings
import android.widget.FrameLayout
import android.widget.TextView
import android.view.Gravity
import org.json.JSONArray
import org.json.JSONObject
import org.json.JSONTokener
import java.io.ByteArrayInputStream
import java.util.UUID

/**
 * Standard-base renderer. Only local, bundled HTML/JS runs inside WebView; requests to HTTPS
 * tile/style servers are resource fetches. No JavascriptInterface, cookies/credential bridge,
 * external navigation, file access, automatic permission prompts or arbitrary native actions.
 */
internal class NativeMapWebFallback(context: Context, private val event: (String,String)->Unit): FrameLayout(context) {
    private val handler=Handler(Looper.getMainLooper())
    private val browser=WebView(context)
    private var disposed=false
    private var ready=false
    private var fatal:String?=null
    private var attached=false
    private var polling=false
    private var style:Pair<String,JSONObject>?=null
    private var camera:JSONObject?=null
    private val pending=mutableMapOf<String,(String)->Unit>()
    private val timeouts=mutableMapOf<String,Runnable>()
    private val bootDeadline=Runnable { if(!disposed&&!ready&&fatal==null) failBoot("Web renderer initialization timed out") }
    private val pollTask=Runnable { poll() }
    companion object {
        private const val ORIGIN="maplibre-uts.invalid"
        private const val PAGE="https://maplibre-uts.invalid/fallback.html"
        private val events=setOf("styleload","error","click","longclick","cameramovestart","cameraidle","offlineresult","offlineprogress","offlineerror")
        fun error(code:String,message:String)=JSONObject().put("ok",false).put("code",code).put("message",message).toString()
        private fun blocked()=WebResourceResponse("text/plain","UTF-8",403,"Forbidden",emptyMap(),ByteArrayInputStream(ByteArray(0)))
    }

    init {
        browser.setBackgroundColor(Color.rgb(241,245,249))
        browser.settings.apply {
            javaScriptEnabled=true
            domStorageEnabled=true
            allowFileAccess=false
            allowContentAccess=false
            javaScriptCanOpenWindowsAutomatically=false
            setSupportMultipleWindows(false)
            mixedContentMode=WebSettings.MIXED_CONTENT_NEVER_ALLOW
            setGeolocationEnabled(true)
        }
        browser.webViewClient=object:WebViewClient(){
            override fun shouldOverrideUrlLoading(view:WebView,request:WebResourceRequest):Boolean = true
            override fun shouldInterceptRequest(view:WebView,request:WebResourceRequest):WebResourceResponse? {
                val url=request.url
                if(url.scheme!="https")return blocked()
                if(url.host==ORIGIN){
                    val path=url.path ?: return blocked()
                    if(request.isForMainFrame && path!="/fallback.html")return blocked()
                    val asset=FallbackWebAssets.get(path)?:return blocked()
                    return WebResourceResponse(asset.mime,"UTF-8",200,"OK",
                        mapOf("Cache-Control" to "no-store","X-Content-Type-Options" to "nosniff"),
                        ByteArrayInputStream(asset.bytes))
                }
                // A style/tile resource may be remote HTTPS, but remote documents cannot load.
                return if(request.isForMainFrame) blocked() else null
            }
            override fun onPageFinished(view:WebView,url:String){ if(url==PAGE&&!disposed)schedulePoll(0) }
        }
        // Do not request Android runtime permission here. Only our embedded same-origin page
        // may use the app's already-authorized foreground location, with no persistent grant.
        browser.webChromeClient=object:WebChromeClient(){
            override fun onGeolocationPermissionsShowPrompt(origin:String?, callback:GeolocationPermissions.Callback?){
                val foreground=context.checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)==PackageManager.PERMISSION_GRANTED ||
                    context.checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION)==PackageManager.PERMISSION_GRANTED
                callback?.invoke(origin, !disposed&&foreground&&origin=="https://"+ORIGIN, false)
            }
        }
        browser.setDownloadListener { _,_,_,_,_-> Unit }
        addView(browser,LayoutParams(LayoutParams.MATCH_PARENT,LayoutParams.MATCH_PARENT))
        browser.loadUrl(PAGE)
        handler.postDelayed(bootDeadline,20000)
    }

    fun setMapStyle(url:String){setStyleCommand("setStyle",JSONObject().put("url",url))}
    fun setMapStyleJSON(json:String){
        try{setStyleCommand("setStyleObject",JSONObject().put("style",JSONObject(json)))}
        catch(_:Exception){event("error",JSONObject().put("code","INVALID_ARGUMENT").put("message","Invalid style JSON").toString())}
    }
    private fun setStyleCommand(command:String,args:JSONObject){
        style=command to args
        if(ready)execute(command,args.toString(),true){notifyError(it)}
    }
    fun setMapCamera(lng:Double,lat:Double,zoom:Double){
        camera=JSONObject().put("lng",lng).put("lat",lat).put("zoom",zoom)
        if(ready)execute("setCamera",camera!!.toString(),true){notifyError(it)}
    }
    private fun notifyError(response:String){
        val r=try{JSONObject(response)}catch(_:Exception){return}
        if(!r.optBoolean("ok"))event("error",r.toString())
    }
    private fun failBoot(message:String){
        if(disposed||fatal!=null)return
        fatal=message
        ready=false
        handler.removeCallbacks(bootDeadline)
        event("error",JSONObject().put("code","WEBGL_UNAVAILABLE").put("message",message).toString())
        val label=TextView(context).apply{
            text="MapLibre GL JS 无法初始化\n$message\n请检查 Android System WebView / WebGL2"
            gravity=Gravity.CENTER
            setTextColor(Color.rgb(55,65,81))
            setBackgroundColor(Color.rgb(241,245,249))
            textSize=14f
            setPadding(16,16,16,16)
        }
        addView(label,LayoutParams(LayoutParams.MATCH_PARENT,LayoutParams.MATCH_PARENT))
        val callbacks=pending.values.toList()
        pending.clear()
        timeouts.values.forEach{handler.removeCallbacks(it)};timeouts.clear()
        callbacks.forEach{it(error("WEBGL_UNAVAILABLE",message))}
    }
    private fun onReady(){
        if(disposed||ready||fatal!=null)return
        ready=true
        handler.removeCallbacks(bootDeadline)
        style?.let{(command,args)->execute(command,args.toString(),true){notifyError(it)}}
        camera?.let{execute("setCamera",it.toString(),true){notifyError(it)}}
        event("mapready",JSONObject().put("backend","web").toString())
    }
    private fun schedulePoll(delay:Long=80){
        if(disposed||!attached||fatal!=null||polling)return
        handler.removeCallbacks(pollTask)
        handler.postDelayed(pollTask,delay)
    }
    private fun poll(){
        if(disposed||!attached||fatal!=null||polling)return
        polling=true
        browser.evaluateJavascript("typeof window.__maplibreDrain==='function'?window.__maplibreDrain():'[]'"){raw->
            polling=false
            if(disposed)return@evaluateJavascript
            try{
                val result=JSONTokener(raw ?: "null").nextValue()
                if(result is String){
                    val messages=JSONArray(result)
                    for(i in 0 until messages.length()){
                        val m=messages.getJSONObject(i)
                        when(m.optString("kind")){
                            "ready"->onReady()
                            "fatal"->failBoot(m.optString("message","WebGL2 unavailable"))
                            "event"->{val type=m.optString("type");if(type in events)event(type,(m.optJSONObject("data")?:JSONObject()).toString())}
                            "result"->{
                                val req=m.optString("requestId")
                                val callback=pending.remove(req)
                                timeouts.remove(req)?.let{handler.removeCallbacks(it)}
                                if(callback!=null)callback((m.optJSONObject("response")?:JSONObject(error("INVALID_OPERATION","Invalid response"))).toString())
                            }
                        }
                    }
                }
            }catch(_:Exception){ /* Malformed render data is ignored; each request has a timeout. */ }
            schedulePoll(if(pending.isEmpty())100 else 35)
        }
    }
    fun execute(command:String,args:String,direct:Boolean,callback:(String)->Unit){
        if(disposed){callback(error("MAP_DISPOSED","Map was disposed"));return}
        fatal?.let{callback(error("WEBGL_UNAVAILABLE",it));return}
        if(!ready){callback(error("MAP_NOT_READY","Wait for mapready"));return}
        if(pending.size>=128){callback(error("TOO_MANY_REQUESTS","Too many pending requests"));return}
        val parsed=try{JSONObject(args)}catch(_:Exception){callback(error("INVALID_ARGUMENT","Expected JSON object"));return}
        val id=UUID.randomUUID().toString()
        pending[id]=callback
        val timeout=Runnable{val cb=pending.remove(id);timeouts.remove(id);cb?.invoke(error("TIMEOUT","Web map command timed out"))}
        timeouts[id]=timeout;handler.postDelayed(timeout,20000)
        val script="window.__maplibreDispatch("+JSONObject.quote(id)+","+JSONObject.quote(command)+",JSON.parse("+JSONObject.quote(parsed.toString())+"),"+direct+")"
        browser.evaluateJavascript(script,null)
        schedulePoll(0)
    }
    override fun onAttachedToWindow(){super.onAttachedToWindow();attached=true;browser.onResume();schedulePoll(0)}
    override fun onDetachedFromWindow(){attached=false;handler.removeCallbacks(pollTask);if(!disposed)browser.evaluateJavascript("window.__maplibrePause?.()",null);browser.onPause();super.onDetachedFromWindow()}
    fun dispose(){
        if(disposed)return
        disposed=true
        handler.removeCallbacksAndMessages(null)
        val callbacks=pending.values.toList();pending.clear();timeouts.clear()
        callbacks.forEach{it(error("MAP_DISPOSED","Map was disposed"))}
        browser.stopLoading()
        browser.webViewClient=WebViewClient()
        removeAllViews()
        browser.destroy()
    }
}
