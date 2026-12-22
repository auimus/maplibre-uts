package uts.sdk.modules.maplibreMap

import android.app.Activity
import android.app.Application
import android.content.Context
import android.content.ContextWrapper
import android.os.Bundle
import android.widget.FrameLayout
import org.maplibre.android.MapLibre
import org.maplibre.android.camera.CameraPosition
import org.maplibre.android.geometry.LatLng
import org.maplibre.android.maps.MapLibreMap
import org.maplibre.android.maps.MapView
import org.maplibre.android.maps.Style
import org.json.JSONObject

/**
 * One renderer per mounted component. No static MapView or cross-page listener.
 * All calls from the UTS adapter are on the main thread.
 */
class NativeMap(context: Context) : FrameLayout(context), Application.ActivityLifecycleCallbacks {
    private val host = findActivity(context)
    private val application = host?.application
    private val mapView: MapView
    private var map: MapLibreMap? = null
    private var active = false
    private var started = false
    private var resumed = false
    private var destroyed = false
    private var hostResumed = true
    private var styleValue = ""
    private var styleIsJson = false
    private var ready = false
    private val offline by lazy { NativeMapOffline(context.applicationContext, ::emit) }
    private var eventListener: ((String, String) -> Unit)? = null
    private val failureListener = MapView.OnDidFailLoadingMapListener { message ->
        if (!destroyed) {
            ready = false
            emit("error", JSONObject().put("message", message))
        }
    }
    private fun pointEvent(type: String, point: LatLng) {
        val payload = JSONObject().put("longitude", point.longitude).put("latitude", point.latitude)
        map?.projection?.toScreenLocation(point)?.let { pixel ->
            payload.put("x", pixel.x.toDouble()).put("y", pixel.y.toDouble())
        }
        emit(type, payload)
    }
    private val clickListener = MapLibreMap.OnMapClickListener { point -> pointEvent("click",point); false }
    private val longClickListener = MapLibreMap.OnMapLongClickListener { point -> pointEvent("longclick",point); false }
    private val moveStartedListener = MapLibreMap.OnCameraMoveStartedListener { reason ->
        emit("cameramovestart", JSONObject().put("reason", reason))
    }
    private val cameraListener = MapLibreMap.OnCameraIdleListener {
        map?.cameraPosition?.let { camera ->
            camera.target?.let { target ->
                longitude = target.longitude; latitude = target.latitude; zoom = camera.zoom
                bearing = camera.bearing; pitch = camera.tilt
                emit("cameraidle", JSONObject().put("longitude", target.longitude)
                    .put("latitude", target.latitude).put("zoom", camera.zoom)
                    .put("bearing", camera.bearing).put("pitch", camera.tilt))
            }
        }
    }
    private var longitude = 0.0
    private var latitude = 0.0
    private var zoom = 1.0
    private var bearing = 0.0
    private var pitch = 0.0

    init {
        MapLibre.getInstance(context.applicationContext)
        mapView = MapView(context)
        addView(mapView, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        mapView.onCreate(null)
        application?.registerActivityLifecycleCallbacks(this)
        mapView.addOnDidFailLoadingMapListener(failureListener)
        mapView.getMapAsync {
            if (!destroyed) {
                map = it
                it.addOnMapClickListener(clickListener)
                it.addOnMapLongClickListener(longClickListener)
                it.addOnCameraMoveStartedListener(moveStartedListener)
                it.addOnCameraIdleListener(cameraListener)
                applyCamera()
                emit("mapready")
                loadStyle()
            }
        }
    }

    fun setMapStyle(url: String) {
        if (destroyed || url.isBlank() || (!styleIsJson && styleValue == url && ready)) return
        styleValue = url
        styleIsJson = false
        loadStyle()
    }

    fun setMapStyleJSON(json: String) {
        if (destroyed) return
        try {
            val style = JSONObject(json)
            require(style.optInt("version", -1) == 8 && style.optJSONObject("sources") != null && style.optJSONArray("layers") != null) { "Expected MapLibre style version 8 with sources and layers" }
        } catch (error: Exception) {
            emit("error", JSONObject().put("message", "Invalid style JSON"))
            return
        }
        styleValue = json
        styleIsJson = true
        loadStyle()
    }

    fun setEventListener(callback: (String, String) -> Unit) {
        if (!destroyed) eventListener = callback
    }

    private fun emit(type: String, data: JSONObject = JSONObject()) {
        if (!destroyed) eventListener?.invoke(type, data.toString())
    }

    // Borrowed native objects. Ownership and lifecycle always remain with this component.
    fun nativeMapObject(): Any? = if (destroyed) null else map
    fun nativeMapViewObject(): Any? = if (destroyed) null else mapView

    fun execute(command: String, args: String): String = if (destroyed) NativeMapCommands.error("MAP_DISPOSED", "Map was disposed") else if (command in NativeMapOffline.commands) offline.execute(command,args) else NativeMapCommands.execute(map, ready, command, args, context)

    private var styleGeneration = 0
    private fun loadStyle() {
        val renderer = map ?: return
        if (styleValue.isBlank() || destroyed) return
        ready = false
        val generation = ++styleGeneration
        val builder = Style.Builder()
        if (styleIsJson) builder.fromJson(styleValue) else builder.fromUri(styleValue)
        renderer.setStyle(builder) {
            if (!destroyed && generation == styleGeneration) {
                ready = true
                emit("styleload")
            }
        }
    }

    fun setMapCamera(lng: Double, lat: Double, level: Double) {
        if (destroyed || !lng.isFinite() || !lat.isFinite() || !level.isFinite()) return
        longitude = lng
        latitude = lat.coerceIn(-85.051129, 85.051129)
        zoom = level.coerceIn(0.0, 22.0)
        applyCamera()
    }

    private fun applyCamera() {
        map?.cameraPosition = CameraPosition.Builder()
            .target(LatLng(latitude, longitude)).zoom(zoom).bearing(bearing).tilt(pitch).build()
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        active = true
        sync()
    }

    override fun onDetachedFromWindow() {
        active = false
        sync()
        super.onDetachedFromWindow()
    }

    private fun sync() {
        if (destroyed) return
        if (active && hostResumed) {
            if (!started) { mapView.onStart(); started = true }
            if (!resumed) { mapView.onResume(); resumed = true }
        } else {
            if (resumed) { mapView.onPause(); resumed = false }
            if (started) { mapView.onStop(); started = false }
        }
    }

    fun dispose() {
        if (destroyed) return
        active = false
        sync()
        destroyed = true
        offline.dispose()
        application?.unregisterActivityLifecycleCallbacks(this)
        map?.removeOnMapClickListener(clickListener)
        map?.removeOnMapLongClickListener(longClickListener)
        map?.removeOnCameraMoveStartedListener(moveStartedListener)
        map?.removeOnCameraIdleListener(cameraListener)
        mapView.removeOnDidFailLoadingMapListener(failureListener)
        eventListener = null
        map = null
        mapView.onDestroy()
        removeAllViews()
    }

    override fun onActivityResumed(activity: Activity) { if (activity === host) { hostResumed = true; sync() } }
    override fun onActivityPaused(activity: Activity) { if (activity === host) { hostResumed = false; sync() } }
    override fun onActivityStopped(activity: Activity) { if (activity === host) { hostResumed = false; sync() } }
    override fun onActivityDestroyed(activity: Activity) { if (activity === host) dispose() }
    override fun onActivityCreated(activity: Activity, state: Bundle?) {}
    override fun onActivityStarted(activity: Activity) {}
    override fun onActivitySaveInstanceState(activity: Activity, state: Bundle) {
        // Host state is shared across views; do not overwrite it with an instance-specific map state.
        // Lifecycle recreation and persistent camera state will be verified in the native test matrix.
    }

    companion object {
        private fun findActivity(context: Context): Activity? {
            var current = context
            while (true) {
                if (current is Activity) return current
                if (current !is ContextWrapper || current.baseContext === current) return null
                current = current.baseContext
            }
        }
    }
}
