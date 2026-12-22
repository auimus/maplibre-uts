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
    private var styleUrl = ""
    private var longitude = 0.0
    private var latitude = 0.0
    private var zoom = 1.0

    init {
        MapLibre.getInstance(context.applicationContext)
        mapView = MapView(context)
        addView(mapView, LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT))
        mapView.onCreate(null)
        application?.registerActivityLifecycleCallbacks(this)
        mapView.getMapAsync {
            if (!destroyed) {
                map = it
                applyCamera()
                if (styleUrl.isNotEmpty()) it.setStyle(styleUrl)
            }
        }
    }

    fun setMapStyle(url: String) {
        if (destroyed || styleUrl == url || url.isBlank()) return
        styleUrl = url
        map?.setStyle(url)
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
            .target(LatLng(latitude, longitude)).zoom(zoom).build()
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
        application?.unregisterActivityLifecycleCallbacks(this)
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
