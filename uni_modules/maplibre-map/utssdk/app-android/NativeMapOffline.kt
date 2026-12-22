package uts.sdk.modules.maplibreMap

import android.content.Context
import android.os.Handler
import android.os.Looper
import org.json.JSONArray
import org.json.JSONObject
import org.maplibre.android.geometry.LatLngBounds
import org.maplibre.android.offline.*
import java.util.UUID
import kotlin.math.*

/** Explicit offline operations: creating a region never starts a download. */
internal class NativeMapOffline(
    private val context: Context,
    private val emit: (String,JSONObject)->Unit
) {
    private val manager by lazy { OfflineManager.getInstance(context.applicationContext) }
    private val handler=Handler(Looper.getMainLooper())
    private val active=mutableMapOf<String,OfflineRegion>()
    private var disposed=false
    companion object {
        val commands=setOf("createOfflineRegion","listOfflineRegions","getOfflineRegionStatus",
            "resumeOfflineRegion","pauseOfflineRegion","deleteOfflineRegion")
        // All operations happen on main; a second map must not take over another map's active download.
        private val owners=mutableMapOf<String,NativeMapOffline>()
        private val deleting=mutableSetOf<String>()
        private const val namespace="maplibre-uts-v1"
    }
    private fun metadata(region: OfflineRegion): JSONObject? = try {
        JSONObject(String(region.metadata,Charsets.UTF_8)).takeIf { it.optString("namespace")==namespace && it.optString("id").isNotBlank() }
    } catch(_: Exception){null}
    private fun describe(region: OfflineRegion): JSONObject = metadata(region)!!.put("nativeId",region.id.toString())
    private fun status(id:String,s:OfflineRegionStatus): JSONObject = JSONObject().put("id",id)
        .put("active",s.downloadState==OfflineRegion.STATE_ACTIVE).put("complete",s.isComplete)
        .put("completedResources",s.completedResourceCount).put("requiredResources",s.requiredResourceCount)
        .put("completedBytes",s.completedResourceSize).put("completedTiles",s.completedTileCount)
        .put("requiredResourcesPrecise",s.isRequiredResourceCountPrecise)
    private fun result(op:String,data:Any) {
        handler.post { if(!disposed) emit("offlineresult",JSONObject().put("operationId",op).put("response",JSONObject().put("ok",true).put("data",data))) }
    }
    private fun failure(op:String,message:String,code:String="INVALID_OPERATION") {
        handler.post { if(!disposed) emit("offlineresult",JSONObject().put("operationId",op).put("response",JSONObject().put("ok",false).put("code",code).put("message",message))) }
    }
    private fun number(a:JSONObject,key:String,default:Double?=null):Double {
        val n=if(!a.has(key)&&default!=null) default else a.getDouble(key)
        require(n.isFinite()) {"Invalid $key"};return n
    }
    private fun pair(a:JSONArray):Pair<Double,Double> {
        require(a.length()==2);return a.getDouble(0) to a.getDouble(1)
    }
    private fun create(op:String,a:JSONObject) {
        val name=a.getString("name"); require(name.isNotBlank()&&name.length<=128) {"Invalid region name"}
        val url=a.getString("styleURL");require(url.startsWith("https://")||url.startsWith("http://")) {"Offline styleURL requires HTTP(S)"}
        val b=a.getJSONArray("bounds");require(b.length()==2)
        val (w,s)=pair(b.getJSONArray(0));val(e,n)=pair(b.getJSONArray(1))
        require(w in -180.0..180.0 && e in -180.0..180.0 && w<e && s in -85.051129..85.051129 && n in -85.051129..85.051129 && s<n) {"Invalid offline bounds"}
        val min=number(a,"minZoom",0.0);val max=number(a,"maxZoom")
        require(min in 0.0..22.0 && max in min..22.0 && min%1==0.0&&max%1==0.0) {"Invalid offline zoom range"}
        val maxBytes=number(a,"maxBytes",536870912.0)
        require(maxBytes in 1048576.0..2147483648.0 && maxBytes%1==0.0) {"maxBytes must be 1 MiB...2 GiB"}
        // A coarse upper bound per source, not an actual SDK/download estimate.
        var tiles=0.0
        for(z in min.toInt()..max.toInt()){
            val size=2.0.pow(z)
            fun y(lat:Double)=((1-ln(tan(lat*PI/180)+1/cos(lat*PI/180))/PI)/2)*size
            tiles+=(ceil((e+180)/360*size)-floor((w+180)/360*size)+1)*(ceil(y(s))-floor(y(n))+1)
        }
        require(tiles<=100000) {"Region exceeds 100,000 estimated tiles per source; narrow bounds or zoom"}
        val ratio=number(a,"pixelRatio",context.resources.displayMetrics.density.toDouble()).toFloat()
        require(ratio in 0.5f..4f) {"Invalid pixel ratio"}
        val id=UUID.randomUUID().toString()
        val meta=JSONObject().put("namespace",namespace).put("id",id).put("name",name).put("bounds",b)
            .put("styleURL",url).put("minZoom",min).put("maxZoom",max).put("maxBytes",maxBytes.toLong())
        val definition=OfflineTilePyramidRegionDefinition(url,LatLngBounds.from(n,e,s,w),min,max,ratio)
        manager.createOfflineRegion(definition,meta.toString().toByteArray(Charsets.UTF_8),object:OfflineManager.CreateOfflineRegionCallback{
            override fun onCreate(offlineRegion:OfflineRegion) { result(op,describe(offlineRegion)) }
            override fun onError(error:String){failure(op,error)}
        })
    }
    private fun lookup(op:String,id:String,work:(OfflineRegion)->Unit) {
        if(id in deleting){failure(op,"Region deletion is pending","REGION_IN_USE");return}
        if(owners[id]!=null&&owners[id]!==this@NativeMapOffline){failure(op,"Region is being downloaded by another component","REGION_IN_USE");return}
        active[id]?.let { work(it);return }
        manager.listOfflineRegions(object:OfflineManager.ListOfflineRegionsCallback{
            override fun onList(offlineRegions:Array<OfflineRegion>?){
                if(disposed)return
                if(id in deleting || owners[id]!=null&&owners[id]!==this@NativeMapOffline){failure(op,"Region is in use","REGION_IN_USE");return}
                val region=offlineRegions.orEmpty().firstOrNull {metadata(it)?.optString("id")==id}
                if(region==null){failure(op,"Offline region not found");return}
                try {work(region)}catch(e:Exception){failure(op,e.message?:"Offline operation failed")}
            }
            override fun onError(error:String){failure(op,error)}
        })
    }
    private fun pause(id:String,region:OfflineRegion){
        region.setDownloadState(OfflineRegion.STATE_INACTIVE)
        region.setObserver(null)
        active.remove(id)
        if(owners[id]===this)owners.remove(id)
    }
    private fun resume(id:String,region:OfflineRegion) {
        if(active.containsKey(id))return
        val limit=metadata(region)!!.optLong("maxBytes",536870912)
        owners[id]=this;active[id]=region
        region.setObserver(object:OfflineRegion.OfflineRegionObserver{
            override fun onStatusChanged(status:OfflineRegionStatus){
                if(disposed||active[id]!==region)return
                val payload=status(id,status)
                if(status.isComplete||status.completedResourceSize>=limit) {
                    pause(id,region);payload.put("active",false)
                    if(!status.isComplete)payload.put("limitReached",true)
                }
                emit("offlineprogress",payload)
            }
            override fun onError(error:OfflineRegionError){
                if(!disposed&&active[id]===region)emit("offlineerror",JSONObject().put("id",id).put("message",error.message).put("reason",error.reason))
            }
            override fun mapboxTileCountLimitExceeded(limit:Long){
                if(!disposed&&active[id]===region){pause(id,region);emit("offlineerror",JSONObject().put("id",id).put("message","SDK tile count limit reached").put("limit",limit))}
            }
        })
        // Status first: do not resume an already complete/oversized region.
        region.getStatus(object:OfflineRegion.OfflineRegionStatusCallback{
            override fun onStatus(status:OfflineRegionStatus?){
                if(disposed||active[id]!==region)return
                if(status==null){pause(id,region);emit("offlineerror",JSONObject().put("id",id).put("message","Missing offline status"));return}
                if(status.isComplete||status.completedResourceSize>=limit){
                    pause(id,region);emit("offlineprogress",status(id,status).put("active",false).put("limitReached",!status.isComplete))
                }else region.setDownloadState(OfflineRegion.STATE_ACTIVE)
            }
            override fun onError(error:String?){if(active[id]===region){pause(id,region);if(!disposed)emit("offlineerror",JSONObject().put("id",id).put("message",error ?: "Offline error"))}}
        })
    }
    fun execute(command:String,json:String):String {
        if(disposed)return NativeMapCommands.error("MAP_DISPOSED","Map was disposed")
        val op=UUID.randomUUID().toString()
        return try {
            val a=JSONObject(json)
            when(command){
                "createOfflineRegion"->create(op,a.getJSONObject("options"))
                "listOfflineRegions"->manager.listOfflineRegions(object:OfflineManager.ListOfflineRegionsCallback{
                    override fun onList(offlineRegions:Array<OfflineRegion>?){result(op,JSONArray(offlineRegions.orEmpty().filter{metadata(it)!=null}.map{describe(it)}))}
                    override fun onError(error:String){failure(op,error)}
                })
                else->{
                    val id=a.getString("id");require(id.isNotBlank())
                    lookup(op,id){region->
                        when(command){
                            "getOfflineRegionStatus"->region.getStatus(object:OfflineRegion.OfflineRegionStatusCallback{
                                override fun onStatus(status:OfflineRegionStatus?){if(status==null)failure(op,"Missing offline status") else result(op,status(id,status))}
                                override fun onError(error:String?){failure(op,error ?: "Offline status failed")}
                            })
                            "resumeOfflineRegion"->{resume(id,region);result(op,true)}
                            "pauseOfflineRegion"->{pause(id,region);result(op,true)}
                            "deleteOfflineRegion"->{
                                pause(id,region)
                                deleting.add(id)
                                region.delete(object:OfflineRegion.OfflineRegionDeleteCallback{
                                    override fun onDelete(){deleting.remove(id);result(op,true)}
                                    override fun onError(error:String){deleting.remove(id);failure(op,error)}
                                })
                            }
                            else->failure(op,"Unsupported offline operation","UNSUPPORTED_COMMAND")
                        }
                    }
                }
            }
            JSONObject().put("ok",true).put("data",JSONObject().put("operationId",op)).toString()
        }catch(e:Exception){NativeMapCommands.error("INVALID_ARGUMENT",e.message?:"Invalid offline arguments")}
    }
    fun dispose(){
        disposed=true
        active.toMap().forEach{(id,region)->pause(id,region)}
    }
}
