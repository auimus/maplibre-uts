package uts.sdk.modules.maplibreMap

import org.maplibre.android.maps.MapLibreMap
import java.util.concurrent.ConcurrentHashMap
import org.json.JSONObject

/**
 * Native developer extension point for commands not yet in the portable facade.
 * Register stateless handlers from Android UTS/Kotlin, never from untrusted JS.
 * Handlers receive the current borrowed MapLibreMap on the UI thread.
 * A handler must not retain map or activity references after the call.
 */
object NativeMapExtensions {
    private val commands = ConcurrentHashMap<String, (MapLibreMap, Boolean, String) -> String>()

    @JvmStatic fun register(name: String, handler: (MapLibreMap, Boolean, String) -> String): Boolean {
        require(name.matches(Regex("ext\\.[a-zA-Z0-9_.-]+"))) { "Extension names must start with ext." }
        return commands.putIfAbsent(name, handler) == null
    }

    @JvmStatic fun unregister(name: String): Boolean = commands.remove(name) != null

    internal fun run(map: MapLibreMap, ready: Boolean, name: String, json: String): String? {
        val handler = commands[name] ?: return null
        val result = JSONObject(handler(map, ready, json))
        require(result.opt("ok") is Boolean) { "Extension response requires boolean ok" }
        return result.toString()
    }
}
