package uts.sdk.modules.maplibreMap

import org.json.JSONArray
import org.json.JSONObject

/** Translates public method arguments to the legacy internal command schema.
 * No SDK types here: the standard debug base can still report SDK_UNAVAILABLE.
 */
internal object DirectMapArguments {
    fun normalize(command: String, json: String): String {
        val args = JSONObject(json)
        val options = args.optJSONObject("options") ?: JSONObject()
        val result = when (command) {
            "addSource" -> JSONObject(args.getJSONObject("source").toString()).put("id", args.getString("id"))
            "addLayer" -> JSONObject(args.getJSONObject("layer").toString()).apply {
                if (!args.isNull("beforeId")) put("before", args.getString("beforeId"))
            }
            "jumpTo", "easeTo" -> options.apply {
                if (has("center")) {
                    val center = getJSONArray("center")
                    require(center.length() == 2) { "center must be [longitude, latitude]" }
                    put("longitude", center.getDouble(0))
                    put("latitude", center.getDouble(1))
                }
            }
            "setGestures" -> options
            "fitBounds" -> {
                val bounds = args.getJSONArray("bounds")
                require(bounds.length() == 2) { "bounds must be [[west,south],[east,north]]" }
                val sw = bounds.getJSONArray(0)
                val ne = bounds.getJSONArray(1)
                require(sw.length() == 2 && ne.length() == 2) { "bounds points must be [longitude, latitude]" }
                options.put("west", sw.getDouble(0)).put("south", sw.getDouble(1))
                    .put("east", ne.getDouble(0)).put("north", ne.getDouble(1))
            }
            "project" -> pair(args.getJSONArray("lngLat"), "longitude", "latitude")
            "unproject" -> pair(args.getJSONArray("point"), "x", "y")
            "queryRenderedFeatures" -> {
                val point = pair(args.getJSONArray("point"), "x", "y")
                if (options.has("layers")) point.put("layers", options.getJSONArray("layers"))
                if (options.has("filter")) point.put("filter", options.getJSONArray("filter"))
                point
            }
            "querySourceFeatures" -> options.put("id", args.getString("id")).apply {
                if (has("sourceLayer")) put("sourceLayers", JSONArray().put(getString("sourceLayer")))
            }
            "addImage" -> options.put("id", args.getString("id")).put("base64", args.getString("base64"))
            else -> args
        }
        return result.toString()
    }

    private fun pair(values: JSONArray, first: String, second: String): JSONObject {
        require(values.length() == 2) { "Expected a pair of coordinates" }
        return JSONObject().put(first, values.getDouble(0)).put(second, values.getDouble(1))
    }
}
