package uts.sdk.modules.maplibreMap

import android.graphics.PointF
import android.graphics.BitmapFactory
import android.util.Base64
import org.json.JSONArray
import org.json.JSONObject
import org.maplibre.android.camera.CameraPosition
import org.maplibre.android.camera.CameraUpdateFactory
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.geometry.LatLngBounds
import org.maplibre.android.maps.MapLibreMap
import org.maplibre.android.maps.Style
import org.maplibre.android.style.expressions.Expression
import org.maplibre.android.style.layers.*
import org.maplibre.android.style.sources.*
import org.maplibre.geojson.FeatureCollection
import kotlin.math.roundToInt

/** Android-only command API. Keep the UTS boundary JSON-based to preserve Style Spec expressions. */
internal object NativeMapCommands {
    fun error(code: String, message: String): String =
        JSONObject().put("ok", false).put("code", code).put("message", message).toString()

    fun execute(map: MapLibreMap?, ready: Boolean, command: String, args: String, context: android.content.Context): String {
        if (map == null) return error("MAP_NOT_READY", "Wait for mapready")
        return try {
            val a = JSONObject(args)
            if (command.startsWith("ext.")) return NativeMapExtensions.run(map,ready,command,a.toString())
                ?: error("UNSUPPORTED_COMMAND","Extension not registered: $command")
            val value: Any = if (command in NativeMapAdvanced.commands) NativeMapAdvanced.run(map,ready,command,a,context) else when (command) {
                "getCamera" -> camera(map.cameraPosition)
                "getBounds" -> {
                    val b = map.projection.visibleRegion.latLngBounds
                    JSONObject().put("west",b.longitudeWest).put("south",b.latitudeSouth)
                        .put("east",b.longitudeEast).put("north",b.latitudeNorth)
                }
                "project" -> {
                    val p = map.projection.toScreenLocation(LatLng(a.number("latitude"),a.number("longitude")))
                    JSONObject().put("x",p.x.toDouble()).put("y",p.y.toDouble())
                }
                "unproject" -> {
                    val p = map.projection.fromScreenLocation(PointF(a.number("x").toFloat(),a.number("y").toFloat()))
                    JSONObject().put("longitude",p.longitude).put("latitude",p.latitude)
                }
                "jumpTo", "easeTo" -> {
                    val previous = map.cameraPosition
                    val center = previous.target ?: LatLng(0.0, 0.0)
                    val position = CameraPosition.Builder()
                        .target(LatLng(a.number("latitude", center.latitude).coerceIn(-85.051129,85.051129),
                            a.number("longitude",center.longitude)))
                        .zoom(a.number("zoom",previous.zoom).coerceIn(0.0,22.0))
                        .bearing(a.number("bearing",previous.bearing))
                        .tilt(a.number("pitch",previous.tilt).coerceIn(0.0,60.0)).build()
                    val update = CameraUpdateFactory.newCameraPosition(position)
                    if (command == "easeTo") map.easeCamera(update, a.duration()) else map.moveCamera(update)
                    true
                }
                "fitBounds" -> {
                    val west = a.number("west"); val east = a.number("east")
                    val south = a.number("south"); val north = a.number("north")
                    require(west < east && south < north && west >= -180 && east <= 180 && south >= -85.051129 && north <= 85.051129) {
                        "Expected non-antimeridian bounds west < east and south < north"
                    }
                    val padding = a.number("padding", 32.0).coerceIn(0.0, 1024.0).roundToInt()
                    require(map.width > padding * 2 && map.height > padding * 2) { "Map not laid out or padding exceeds dimensions" }
                    val update = CameraUpdateFactory.newLatLngBounds(LatLngBounds.from(north,east,south,west),padding)
                    if (a.has("duration")) map.easeCamera(update,a.duration()) else map.moveCamera(update)
                    true
                }
                "setGestures" -> {
                    val ui = map.uiSettings
                    if (a.has("scroll")) ui.isScrollGesturesEnabled = a.getBoolean("scroll")
                    if (a.has("zoom")) ui.isZoomGesturesEnabled = a.getBoolean("zoom")
                    if (a.has("rotate")) ui.isRotateGesturesEnabled = a.getBoolean("rotate")
                    if (a.has("pitch")) ui.isTiltGesturesEnabled = a.getBoolean("pitch")
                    if (a.has("doubleTap")) ui.isDoubleTapGesturesEnabled = a.getBoolean("doubleTap")
                    true
                }
                else -> {
                    if (!ready) return error("STYLE_NOT_READY", "Wait for styleload")
                    val style = map.style ?: return error("STYLE_NOT_READY", "Wait for styleload")
                    when (command) {
                        "addSource" -> { addSource(style,a); true }
                        "setGeoJSON" -> {
                            val source = style.getSource(a.id()) as? GeoJsonSource ?: errorArgument("GeoJSON source not found")
                            source.setGeoJson(geoJson(a.getJSONObject("data")))
                            true
                        }
                        "removeSource" -> {
                            require(style.removeSource(a.id())) { "Source not found or still referenced by layers" }; true
                        }
                        "addLayer" -> { addLayer(style,a); true }
                        "removeLayer" -> { require(style.removeLayer(a.id())) { "Layer not found" }; true }
                        "setPaintProperty", "setLayoutProperty" -> {
                            val layer = style.getLayer(a.id()) ?: errorArgument("Layer not found")
                            val name = a.getString("name")
                            val raw = a.get("value")
                            layer.setProperties(property(name, raw, command == "setPaintProperty"))
                            true
                        }
                        "setFilter" -> {
                            val layer = style.getLayer(a.id()) ?: errorArgument("Layer not found")
                            setFilter(layer, expression(a.getJSONArray("filter")))
                            true
                        }
                        "getSources" -> JSONArray(style.sources.map { it.id }.filterNot { it.startsWith("org.maplibre.annotations") })
                        "getLayers" -> JSONArray(style.layers.map { it.id }.filterNot { it.startsWith("org.maplibre.annotations") })
                        "addImage" -> {
                            val id = a.id()
                            require(style.getImage(id) == null) { "Image already exists: $id" }
                            val encoded = a.getString("base64")
                            require(encoded.length <= 2_800_000) { "Image must be at most 2 MB" }
                            val bytes = Base64.decode(encoded.substringAfter("base64,"),Base64.DEFAULT)
                            require(bytes.size <= 2_097_152) { "Image must be at most 2 MB" }
                            val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                            BitmapFactory.decodeByteArray(bytes,0,bytes.size,bounds)
                            require(bounds.outWidth in 1..2048 && bounds.outHeight in 1..2048 &&
                                bounds.outMimeType in setOf("image/png","image/jpeg","image/webp")) {
                                "Expected PNG, JPEG or WebP up to 2048x2048"
                            }
                            val bitmap = BitmapFactory.decodeByteArray(bytes,0,bytes.size)
                                ?: errorArgument("Image decode failed")
                            style.addImage(id, bitmap, a.optBoolean("sdf",false))
                            true
                        }
                        "removeImage" -> {
                            val id = a.id(); require(style.getImage(id) != null) { "Image not found: $id" }
                            style.removeImage(id); true
                        }
                        "querySourceFeatures" -> {
                            val source = style.getSource(a.id()) ?: errorArgument("Source not found")
                            val filter = a.optJSONArray("filter")?.let { expression(it) } ?: Expression.literal(true)
                            val features = when (source) {
                                is GeoJsonSource -> source.querySourceFeatures(filter)
                                is VectorSource -> source.querySourceFeatures(strings(a.getJSONArray("sourceLayers")),filter)
                                else -> errorArgument("Only GeoJSON and vector source features can be queried")
                            }
                            JSONObject(FeatureCollection.fromFeatures(features).toJson())
                        }
                        "queryRenderedFeatures" -> {
                            val point = if (a.has("longitude") && a.has("latitude")) {
                                map.projection.toScreenLocation(LatLng(a.number("latitude"),a.number("longitude")))
                            } else PointF(a.number("x").toFloat(),a.number("y").toFloat())
                            val ids = a.optJSONArray("layers")?.let { strings(it) } ?: emptyArray()
                            val filter = a.optJSONArray("filter")?.let { expression(it) }
                            val features = if (filter != null) map.queryRenderedFeatures(point,filter,*ids) else map.queryRenderedFeatures(point,*ids)
                            JSONObject(FeatureCollection.fromFeatures(features).toJson())
                        }
                        else -> return error("UNSUPPORTED_COMMAND", "Unknown Android map command: $command")
                    }
                }
            }
            JSONObject().put("ok",true).put("data",value).toString()
        } catch (failure: NativeMapAdvanced.Failure) {
            error(failure.code, failure.message ?: "Map command failed")
        } catch (failure: Exception) {
            error("INVALID_OPERATION", failure.message ?: "Map command failed")
        }
    }

    fun camera(position: CameraPosition): JSONObject = JSONObject()
        .put("longitude", position.target?.longitude ?: 0.0)
        .put("latitude", position.target?.latitude ?: 0.0)
        .put("zoom", position.zoom).put("bearing",position.bearing).put("pitch",position.tilt)

    private fun JSONObject.number(key: String, default: Double? = null): Double {
        val n = if (!has(key) && default != null) default else getDouble(key)
        require(n.isFinite()) { "$key must be finite" }; return n
    }
    private fun JSONObject.duration(): Int = number("duration",300.0).coerceIn(1.0,10000.0).roundToInt()
    private fun JSONObject.id(): String = getString("id").also {
        require(it.isNotBlank() && !it.startsWith("org.maplibre.annotations")) { "id must be nonblank and not reserved by MapLibre" }
    }
    private fun errorArgument(message: String): Nothing = throw IllegalArgumentException(message)
    private fun strings(array: JSONArray): Array<String> = Array(array.length()) { array.getString(it) }
    private fun geoJson(data: JSONObject): String {
        require(data.optString("type") in setOf("FeatureCollection","Feature","Point","MultiPoint",
            "LineString","MultiLineString","Polygon","MultiPolygon","GeometryCollection")) { "Expected a GeoJSON object" }
        return data.toString()
    }

    private fun addSource(style: Style, a: JSONObject) {
        val id = a.id()
        require(style.getSource(id) == null) { "Source already exists: $id" }
        val type = a.getString("type")
        val source = when (type) {
            "geojson" -> {
                val options = GeoJsonOptions()
                if (a.has("cluster")) options.withCluster(a.getBoolean("cluster"))
                if (a.has("clusterRadius")) options.withClusterRadius(a.getInt("clusterRadius"))
                if (a.has("clusterMaxZoom")) options.withClusterMaxZoom(a.getInt("clusterMaxZoom"))
                if (a.has("clusterMinPoints")) options.withClusterMinPoints(a.getInt("clusterMinPoints"))
                if (a.has("lineMetrics")) options.withLineMetrics(a.getBoolean("lineMetrics"))
                if (a.has("maxzoom")) options.withMaxZoom(a.getInt("maxzoom"))
                if (a.has("buffer")) options.withBuffer(a.getInt("buffer"))
                if (a.has("tolerance")) options.withTolerance(a.number("tolerance").toFloat())
                if (a.opt("data") is JSONObject) GeoJsonSource(id,geoJson(a.getJSONObject("data")),options)
                else {
                    val uri = a.getString("data")
                    require(uri.isNotBlank()) { "GeoJSON URL must not be blank" }
                    GeoJsonSource(id,options).apply { setUri(uri) }
                }
            }
            "image" -> {
                val url=a.getString("url")
                require(url.isNotBlank()) { "Image URL must not be blank" }
                ImageSource(id,NativeMapAdvanced.imageQuad(a.getJSONArray("coordinates")),java.net.URI(url))
            }
            "vector", "raster", "raster-dem" -> {
                val size = a.optInt("tileSize",512)
                require(size in setOf(256,512)) { "tileSize must be 256 or 512" }
                if (a.has("url")) {
                    val url = a.getString("url")
                    require(url.isNotBlank()) { "TileJSON URL must not be blank" }
                    when(type) { "vector"->VectorSource(id,url); "raster-dem"->RasterDemSource(id,url,size); else->RasterSource(id,url,size) }
                } else {
                    val tiles = strings(a.getJSONArray("tiles"))
                    require(tiles.isNotEmpty() && tiles.all { it.isNotBlank() }) { "tiles must not be empty" }
                    val set = TileSet("2.2.0",*tiles)
                    if (a.has("minzoom")) set.minZoom = a.number("minzoom").toFloat()
                    if (a.has("maxzoom")) set.maxZoom = a.number("maxzoom").toFloat()
                    if (a.has("scheme")) set.scheme = a.getString("scheme")
                    if (a.has("attribution")) set.attribution = a.getString("attribution")
                    if (type=="raster-dem" && a.has("encoding")) {
                        val encoding=a.getString("encoding");require(encoding in setOf("mapbox","terrarium"));set.encoding=encoding
                    }
                    when(type) { "vector"->VectorSource(id,set); "raster-dem"->RasterDemSource(id,set,size); else->RasterSource(id,set,size) }
                }
            }
            else -> errorArgument("Unsupported source type: $type")
        }
        style.addSource(source)
    }

    private fun addLayer(style: Style, a: JSONObject) {
        val id = a.id(); val type = a.getString("type")
        require(style.getLayer(id) == null) { "Layer already exists: $id" }
        val source = a.optString("source")
        if (type != "background") require(style.getSource(source) != null) { "Source not found: $source" }
        val layer: Layer = when(type) {
            "background" -> BackgroundLayer(id)
            "circle" -> CircleLayer(id,source)
            "line" -> LineLayer(id,source)
            "fill" -> FillLayer(id,source)
            "symbol" -> SymbolLayer(id,source)
            "raster" -> RasterLayer(id,source)
            "hillshade" -> { require(style.getSource(source) is RasterDemSource) {"Hillshade requires raster-dem"};HillshadeLayer(id,source) }
            "fill-extrusion" -> FillExtrusionLayer(id,source)
            "heatmap" -> HeatmapLayer(id,source)
            else -> errorArgument("Unsupported layer type: $type")
        }
        if (a.has("source-layer")) {
            val name = a.getString("source-layer")
            when (layer) {
                is CircleLayer -> layer.setSourceLayer(name)
                is LineLayer -> layer.setSourceLayer(name)
                is FillLayer -> layer.setSourceLayer(name)
                is SymbolLayer -> layer.setSourceLayer(name)
                is RasterLayer -> layer.setSourceLayer(name)
                is FillExtrusionLayer -> layer.setSourceLayer(name)
                is HeatmapLayer -> layer.setSourceLayer(name)
                else -> errorArgument("source-layer is not supported for $type")
            }
        }
        if (a.has("minzoom")) layer.minZoom = a.number("minzoom").toFloat()
        if (a.has("maxzoom")) layer.maxZoom = a.number("maxzoom").toFloat()
        if (a.has("filter")) setFilter(layer,expression(a.getJSONArray("filter")))
        val props = mutableListOf<PropertyValue<*>>()
        for ((key,paint) in listOf("paint" to true,"layout" to false)) {
            val values = a.optJSONObject(key) ?: continue
            for (name in values.keys()) props.add(property(name,values.get(name),paint))
        }
        layer.setProperties(*props.toTypedArray())
        val before = a.optString("before")
        if (before.isEmpty()) style.addLayer(layer)
        else {
            require(style.getLayer(before) != null) { "Insertion target not found: $before" }
            style.addLayerBelow(layer,before)
        }
    }

    private fun expression(value: JSONArray): Expression = Expression.Converter.convert(value.toString())

    // Style arrays are either expressions or literal values (dash arrays, text fonts, offsets).
    // Use ["literal", [...]] for ambiguous literal arrays and explicit expressions.
    private fun property(name: String, value: Any, paint: Boolean): PropertyValue<*> {
        val converted: Any? = when {
            value == JSONObject.NULL -> null
            value is JSONArray && value.opt(0) is String && (value.optString(0) == "literal" || name !in setOf("text-font","text-variable-anchor","text-writing-mode") || value.optString(0) in setOf("get","case","match","step","coalesce","interpolate")) ->
                expression(value)
            value is JSONArray -> {
                val elements = (0 until value.length()).map { value.get(it) }
                when {
                    elements.all { it is Number } -> elements.map { (it as Number).toFloat() }.toTypedArray()
                    elements.all { it is String } -> elements.map { it as String }.toTypedArray()
                    else -> errorArgument("Use a Style Spec expression for complex array property $name")
                }
            }
            value is Number -> value.toFloat()
            value is String || value is Boolean -> value
            else -> errorArgument("Unsupported property value for $name")
        }
        return if (paint) PaintPropertyValue(name, converted) else LayoutPropertyValue(name, converted)
    }

    private fun setFilter(layer: Layer, value: Expression) {
        when (layer) {
            is CircleLayer -> layer.setFilter(value)
            is LineLayer -> layer.setFilter(value)
            is FillLayer -> layer.setFilter(value)
            is SymbolLayer -> layer.setFilter(value)
            is FillExtrusionLayer -> layer.setFilter(value)
            is HeatmapLayer -> layer.setFilter(value)
            else -> errorArgument("Filter unsupported for this layer")
        }
    }
}
