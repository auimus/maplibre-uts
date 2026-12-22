package uts.sdk.modules.maplibreMap

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.RectF
import com.google.gson.JsonParser
import org.json.JSONArray
import org.json.JSONObject
import org.maplibre.android.camera.CameraPosition
import org.maplibre.android.camera.CameraUpdateFactory
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.geometry.LatLngQuad
import org.maplibre.android.location.LocationComponentActivationOptions
import org.maplibre.android.location.modes.CameraMode
import org.maplibre.android.maps.MapLibreMap
import org.maplibre.android.maps.Style
import org.maplibre.android.style.expressions.Expression
import org.maplibre.android.style.layers.*
import org.maplibre.android.style.sources.*
import org.maplibre.geojson.FeatureCollection
import kotlin.math.roundToInt

internal object NativeMapAdvanced {
    val commands = setOf(
        "getCenter","setCenter","getZoom","setZoom","getBearing","setBearing","getPitch","setPitch",
        "zoomIn","zoomOut","panTo","flyTo","stop","resetNorth","getMinZoom","setMinZoom","getMaxZoom","setMaxZoom",
        "getMinPitch","setMinPitch","getMaxPitch","setMaxPitch","getPadding","setPadding","getGestures",
        "isStyleLoaded","getStyleJSON","getStyleURL","hasSource","hasLayer","hasImage","getSource","getLayer",
        "setLayerZoomRange","getPaintProperty","getLayoutProperty","getFilter","queryRenderedFeaturesInBounds",
        "setFeatureState","getFeatureState","removeFeatureState","resetFeatureStates",
        "getClusterChildren","getClusterLeaves","getClusterExpansionZoom","setUserLocationEnabled",
        "isUserLocationEnabled","getUserLocation","setTileCacheEnabled","getTileCacheEnabled",
        "setPrefetchesTiles","getPrefetchesTiles","setCompassEnabled","isCompassEnabled",
        "setLogoEnabled","isLogoEnabled","setAttributionEnabled","isAttributionEnabled","setGeoJSONURL","updateImageSource","setUserTrackingMode","getUserTrackingMode"
    )

    class Failure(val code: String, message: String): IllegalArgumentException(message)
    private fun requireStyle(map: MapLibreMap, ready: Boolean): Style =
        if (ready) map.style ?: throw Failure("STYLE_NOT_READY","Wait for styleload") else throw Failure("STYLE_NOT_READY","Wait for styleload")
    private fun JSONObject.number(key: String, fallback: Double? = null): Double {
        val value = if (!has(key) && fallback != null) fallback else getDouble(key)
        require(value.isFinite()) { "$key must be finite" }; return value
    }
    private fun JSONObject.id(key: String = "id"): String = getString(key).also {
        require(it.isNotBlank() && !it.startsWith("org.maplibre.annotations")) { "Invalid $key" }
    }
    private fun JSONObject.options() = optJSONObject("options") ?: JSONObject()
    private fun pair(v: JSONArray): Pair<Double,Double> {
        require(v.length() == 2) { "Expected coordinate pair" }
        val x=v.getDouble(0); val y=v.getDouble(1)
        require(x.isFinite() && y.isFinite()) { "Expected finite coordinates" }; return x to y
    }
    private fun center(v: JSONArray): LatLng {
        val (lng,lat)=pair(v); require(lng in -180.0..180.0 && lat in -85.051129..85.051129) { "Invalid center" }
        return LatLng(lat,lng)
    }
    fun imageQuad(coords:JSONArray): LatLngQuad {
        require(coords.length()==4) {"Expected image corners in top-left, top-right, bottom-right, bottom-left order"}
        val corners=Array(4){center(coords.getJSONArray(it))}
        return LatLngQuad(corners[0],corners[1],corners[2],corners[3])
    }
    private fun duration(options: JSONObject): Int = options.number("duration",300.0).also {
        require(it in 0.0..10000.0) { "duration must be 0...10000 ms" }
    }.roundToInt()
    private fun camera(map: MapLibreMap, options: JSONObject, animate: String = "jump"): Boolean {
        val previous=map.cameraPosition
        val builder=CameraPosition.Builder(previous)
        if(options.has("center")) builder.target(center(options.getJSONArray("center")))
        if(options.has("zoom")) builder.zoom(options.number("zoom").coerceIn(map.minZoomLevel,map.maxZoomLevel))
        if(options.has("bearing")) builder.bearing(options.number("bearing"))
        if(options.has("pitch")) builder.tilt(options.number("pitch").coerceIn(map.minPitch,map.maxPitch))
        val update=CameraUpdateFactory.newCameraPosition(builder.build())
        val time=duration(options)
        when {
            animate=="jump" || time==0 -> map.moveCamera(update)
            animate=="fly" -> map.animateCamera(update,time)
            else -> map.easeCamera(update,time)
        }
        return true
    }
    private fun padding(a: JSONObject): IntArray = listOf("left","top","right","bottom").map {
        a.number(it,0.0).also { n -> require(n in 0.0..8192.0) { "Invalid padding" } }.roundToInt()
    }.toIntArray()
    private fun source(style: Style,id: String): Source = style.getSource(id) ?: throw Failure("INVALID_OPERATION","Source not found: $id")
    private fun layer(style: Style,id: String): Layer = style.getLayer(id) ?: throw Failure("INVALID_OPERATION","Layer not found: $id")
    private fun stateId(target: JSONObject): String {
        val id=target.get("id")
        require(id is String && id.isNotBlank() || id is Number && id.toDouble().isFinite()) { "Feature id must be a string or number" }
        return id.toString()
    }
    private fun locationAllowed(context: Context): Boolean =
        context.checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION)==PackageManager.PERMISSION_GRANTED ||
        context.checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION)==PackageManager.PERMISSION_GRANTED
    fun run(map: MapLibreMap, ready: Boolean, command: String, a: JSONObject, context: Context): Any {
        val current=map.cameraPosition
        val ui=map.uiSettings
        when(command) {
            "getCenter" -> return current.target?.let { JSONArray().put(it.longitude).put(it.latitude) } ?: JSONObject.NULL
            "getZoom" -> return current.zoom
            "getBearing" -> return current.bearing
            "getPitch" -> return current.tilt
            "setCenter" -> return camera(map,JSONObject().put("center",a.getJSONArray("center")))
            "setZoom","setBearing","setPitch" -> {
                val key=command.removePrefix("set").replaceFirstChar { it.lowercaseChar() }
                return camera(map,JSONObject().put(key,a.number("value")))
            }
            "zoomIn","zoomOut" -> return camera(map,a.options().put("zoom",current.zoom+if(command=="zoomIn") 1 else -1),"ease")
            "panTo" -> return camera(map,a.options().put("center",a.getJSONArray("center")),"ease")
            "flyTo" -> return camera(map,a.options(),"fly")
            "stop" -> {map.cancelTransitions(); return true}
            "resetNorth" -> {map.resetNorth(); return true}
            "getMinZoom" -> return map.minZoomLevel
            "getMaxZoom" -> return map.maxZoomLevel
            "getMinPitch" -> return map.minPitch
            "getMaxPitch" -> return map.maxPitch
            "setMinZoom" -> {val n=a.number("value"); require(n in 0.0..map.maxZoomLevel); map.setMinZoomPreference(n); return true}
            "setMaxZoom" -> {val n=a.number("value"); require(n in map.minZoomLevel..22.0); map.setMaxZoomPreference(n); return true}
            "setMinPitch" -> {val n=a.number("value"); require(n in 0.0..map.maxPitch); map.setMinPitchPreference(n); return true}
            "setMaxPitch" -> {val n=a.number("value"); require(n in map.minPitch..60.0); map.setMaxPitchPreference(n); return true}
            "getPadding" -> {val p=map.padding; return JSONObject().put("left",p[0]).put("top",p[1]).put("right",p[2]).put("bottom",p[3])}
            "setPadding" -> {
                val p=padding(a.getJSONObject("padding"))
                require(p[0]+p[2]<map.width && p[1]+p[3]<map.height) { "Padding exceeds map size" }
                map.setPadding(p[0],p[1],p[2],p[3]); return true
            }
            "getGestures" -> return JSONObject().put("scroll",ui.isScrollGesturesEnabled).put("zoom",ui.isZoomGesturesEnabled)
                .put("rotate",ui.isRotateGesturesEnabled).put("pitch",ui.isTiltGesturesEnabled).put("doubleTap",ui.isDoubleTapGesturesEnabled)
            "isStyleLoaded" -> return ready && map.style?.isFullyLoaded == true
            "setTileCacheEnabled" -> {map.setTileCacheEnabled(a.getBoolean("enabled")); return true}
            "getTileCacheEnabled" -> return map.tileCacheEnabled
            "setPrefetchesTiles" -> {map.setPrefetchesTiles(a.getBoolean("enabled")); return true}
            "getPrefetchesTiles" -> return map.prefetchesTiles
            "setCompassEnabled" -> {ui.isCompassEnabled=a.getBoolean("enabled"); return true}
            "isCompassEnabled" -> return ui.isCompassEnabled
            "setLogoEnabled" -> {ui.isLogoEnabled=a.getBoolean("enabled"); return true}
            "isLogoEnabled" -> return ui.isLogoEnabled
            "setAttributionEnabled" -> {ui.isAttributionEnabled=a.getBoolean("enabled"); return true}
            "isAttributionEnabled" -> return ui.isAttributionEnabled
            "isUserLocationEnabled" -> return map.locationComponent.isLocationComponentActivated && map.locationComponent.isLocationComponentEnabled
            "setUserLocationEnabled" -> {
                val enabled=a.getBoolean("enabled")
                val component=map.locationComponent
                if(enabled) {
                    if(!locationAllowed(context)) throw Failure("PERMISSION_REQUIRED","Request foreground location permission in the app first")
                    val style=requireStyle(map,ready)
                    if(!component.isLocationComponentActivated) component.activateLocationComponent(LocationComponentActivationOptions.builder(context,style).build())
                } else if(!component.isLocationComponentActivated) return true
                component.isLocationComponentEnabled=enabled
                return true
            }
            "setUserTrackingMode" -> {
                val component=map.locationComponent
                if(!component.isLocationComponentActivated || !component.isLocationComponentEnabled || !locationAllowed(context))
                    throw Failure("PERMISSION_REQUIRED","Enable user location with app permission first")
                component.cameraMode=when(a.getString("mode")){
                    "none"->CameraMode.NONE;"follow"->CameraMode.TRACKING;"heading"->CameraMode.TRACKING_COMPASS;"course"->CameraMode.TRACKING_GPS
                    else->throw Failure("INVALID_ARGUMENT","Unknown tracking mode")
                };return true
            }
            "getUserTrackingMode" -> {
                if(!map.locationComponent.isLocationComponentActivated)return "none"
                return when(map.locationComponent.cameraMode){
                    CameraMode.TRACKING->"follow";CameraMode.TRACKING_COMPASS->"heading";CameraMode.TRACKING_GPS->"course";CameraMode.NONE->"none";else->"native"
                }
            }
            "getUserLocation" -> {
                if(!locationAllowed(context) || !map.locationComponent.isLocationComponentActivated || !map.locationComponent.isLocationComponentEnabled) return JSONObject.NULL
                val l=map.locationComponent.lastKnownLocation ?: return JSONObject.NULL
                return JSONObject().put("longitude",l.longitude).put("latitude",l.latitude).put("accuracy",l.accuracy).put("timestamp",l.time)
            }
        }
        val style=requireStyle(map,ready)
        when(command) {
            "getStyleJSON" -> return JSONObject(style.json)
            "getStyleURL" -> return style.uri.ifEmpty { null } ?: JSONObject.NULL
            "hasSource" -> return style.getSource(a.id())!=null
            "hasLayer" -> return style.getLayer(a.id())!=null
            "hasImage" -> return style.getImage(a.id())!=null
            "getSource" -> {
                val s=source(style,a.id())
                val kind=when(s){is GeoJsonSource->"geojson";is VectorSource->"vector";is RasterDemSource->"raster-dem";is RasterSource->"raster";is ImageSource->"image";else->"native"}
                val url=when(s){is GeoJsonSource->s.uri;is VectorSource->s.uri;is RasterSource->s.uri;is RasterDemSource->s.uri;is ImageSource->s.uri;else->null}
                return JSONObject().put("id",s.id).put("type",kind).put("url",url ?: JSONObject.NULL)
            }
            "setGeoJSONURL" -> {
                val geo=source(style,a.id()) as? GeoJsonSource ?: throw Failure("UNSUPPORTED_ARGUMENT","GeoJSON source required")
                val url=a.getString("url");require(url.isNotBlank());geo.setUri(url);return true
            }
            "updateImageSource" -> {
                val image=source(style,a.id()) as? ImageSource ?: throw Failure("UNSUPPORTED_ARGUMENT","Image source required")
                val quad=if(a.isNull("coordinates")) null else imageQuad(a.getJSONArray("coordinates"))
                val url=a.getString("url");require(url.isNotBlank());image.setUri(url)
                if(quad!=null)image.setCoordinates(quad);return true
            }
            "getLayer" -> return NativeMapPropertyReads.describe(layer(style,a.id()))
            "getPaintProperty","getLayoutProperty" -> return NativeMapPropertyReads.read(layer(style,a.id()),a.getString("name"),command=="getPaintProperty")
            "getFilter" -> return NativeMapPropertyReads.filter(layer(style,a.id()))
            "setLayerZoomRange" -> {
                val l=layer(style,a.id()); val min=a.number("minzoom"); val max=a.number("maxzoom")
                require(min in 0.0..25.0 && max in min..25.0) {"Invalid zoom range"}
                l.minZoom=min.toFloat(); l.maxZoom=max.toFloat(); return true
            }
            "queryRenderedFeaturesInBounds" -> {
                val b=a.getJSONArray("bounds"); require(b.length()==2)
                val (x1,y1)=pair(b.getJSONArray(0)); val (x2,y2)=pair(b.getJSONArray(1))
                val rect=RectF(minOf(x1,x2).toFloat(),minOf(y1,y2).toFloat(),maxOf(x1,x2).toFloat(),maxOf(y1,y2).toFloat())
                val opts=a.options()
                val ids=opts.optJSONArray("layers")?.let { Array(it.length()){i->it.getString(i)} } ?: emptyArray()
                val filter=opts.optJSONArray("filter")?.let { Expression.Converter.convert(it.toString()) }
                val result=if(filter==null) map.queryRenderedFeatures(rect,*ids) else map.queryRenderedFeatures(rect,filter,*ids)
                return JSONObject(FeatureCollection.fromFeatures(result).toJson())
            }
            "setFeatureState","getFeatureState","removeFeatureState" -> {
                val target=a.getJSONObject("target"); val id=stateId(target)
                val s=source(style,target.id("source"))
                val key=if(a.isNull("key")) null else a.getString("key").also{require(it.isNotBlank())}
                val state=if(command=="setFeatureState") JsonParser.parseString(a.getJSONObject("state").toString()).asJsonObject else null
                return when(s) {
                    is GeoJsonSource -> when(command){
                        "setFeatureState"->s.setFeatureState(id,state!!)
                        "getFeatureState"->s.getFeatureState(id)?.let { JSONObject(it.toString()) } ?: JSONObject()
                        else->if(key==null) s.removeFeatureState(id) else s.removeFeatureState(id,key)
                    }
                    is VectorSource -> {
                        val sl=target.id("sourceLayer")
                        when(command){
                            "setFeatureState"->s.setFeatureState(sl,id,state!!)
                            "getFeatureState"->s.getFeatureState(sl,id)?.let {JSONObject(it.toString())} ?: JSONObject()
                            else->if(key==null) s.removeFeatureState(sl,id) else s.removeFeatureState(sl,id,key)
                        }
                    }
                    else -> throw Failure("UNSUPPORTED_ARGUMENT","Feature state requires GeoJSON or vector source")
                }
            }
            "resetFeatureStates" -> return when(val s=source(style,a.id())) {
                is GeoJsonSource -> s.resetFeatureStates()
                is VectorSource -> s.resetFeatureStates(a.id("sourceLayer"))
                else -> throw Failure("UNSUPPORTED_ARGUMENT","Feature state requires GeoJSON or vector source")
            }
            "getClusterChildren","getClusterLeaves","getClusterExpansionZoom" -> {
                val s=source(style,a.id()) as? GeoJsonSource ?: throw Failure("UNSUPPORTED_ARGUMENT","GeoJSON source required")
                val clusterId=a.number("clusterId"); require(clusterId>=0 && clusterId<=4294967295.0 && clusterId%1==0.0) {"Invalid clusterId"}
                val cluster=s.querySourceFeatures(Expression.literal(true)).firstOrNull {
                    it.hasProperty("cluster_id") && it.getNumberProperty("cluster_id").toDouble()==clusterId
                } ?: throw Failure("INVALID_OPERATION","Cluster not found in loaded tiles")
                return when(command) {
                    "getClusterChildren"->JSONObject(s.getClusterChildren(cluster).toJson())
                    "getClusterExpansionZoom"->s.getClusterExpansionZoom(cluster)
                    else->{
                        val limit=a.number("limit",100.0);val offset=a.number("offset",0.0)
                        require(limit in 1.0..1000.0 && offset in 0.0..Int.MAX_VALUE.toDouble() && limit%1==0.0 && offset%1==0.0) {"Invalid cluster pagination"}
                        JSONObject(s.getClusterLeaves(cluster,limit.toLong(),offset.toLong()).toJson())
                    }
                }
            }
        }
        throw Failure("UNSUPPORTED_COMMAND","Unknown command: $command")
    }
}
