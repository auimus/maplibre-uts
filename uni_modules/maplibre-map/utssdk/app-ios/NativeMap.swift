import UIKit
import CoreLocation
import MapLibre

/// One native map per component. All mutations happen on the main thread.
public class NativeMap: UIView, MLNMapViewDelegate, UIGestureRecognizerDelegate {
    private var mapView: MLNMapView?
    private var styleURLString = ""
    private var ready = false
    private var styleRequested = false
    private var longitude = 0.0
    private var latitude = 0.0
    private var zoom = 1.0
    private var eventListener: ((String, String) -> Void)?
    private var tap: UITapGestureRecognizer?

    public override init(frame: CGRect) {
        super.init(frame: frame)
        let map = MLNMapView(frame: bounds)
        map.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        addSubview(map)
        mapView = map
        map.delegate = self
        let recognizer = UITapGestureRecognizer(target: self, action: #selector(onTap(_:)))
        recognizer.cancelsTouchesInView = false
        recognizer.delegate = self
        map.addGestureRecognizer(recognizer)
        tap = recognizer
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("init(coder:) is unsupported") }

    public func setMapStyle(_ url: String) {
        guard let map = mapView, let parsed = URL(string: url),
              !url.isEmpty, (styleURLString != url || !ready) else { return }
        styleURLString = url
        ready = false
        styleRequested = true
        map.styleURL = parsed
    }

    public func setMapStyleJSON(_ json: String) {
        guard let map = mapView,
              let data = json.data(using: .utf8),
              let style = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              style["version"] as? Int == 8,
              style["sources"] is [String: Any], style["layers"] is [Any] else {
            emit("error", ["message": "Invalid style JSON"])
            return
        }
        styleURLString = ""
        ready = false
        styleRequested = true
        map.styleJSON = json
    }

    public func setEventListener(_ callback: @escaping (String, String) -> Void) {
        eventListener = callback
    }

    private func emit(_ type: String, _ payload: [String: Any] = [:]) {
        guard let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }
        eventListener?(type, json)
    }

    public func mapView(_ mapView: MLNMapView, didFinishLoading style: MLNStyle) {
        guard styleRequested else { return }
        ready = true
        applyCamera()
        emit("styleload")
    }

    public func mapViewDidFailLoadingMap(_ mapView: MLNMapView, withError error: Error) {
        guard styleRequested else { return }
        ready = false
        emit("error", ["message": error.localizedDescription])
    }

    public func mapView(_ mapView: MLNMapView, regionDidChangeAnimated animated: Bool) {
        guard ready else { return }
        let center = mapView.centerCoordinate
        longitude = center.longitude
        latitude = center.latitude
        zoom = mapView.zoomLevel
        emit("cameraidle", ["longitude": center.longitude, "latitude": center.latitude,
                            "zoom": mapView.zoomLevel, "bearing": mapView.direction,
                            "pitch": mapView.camera.pitch])
    }

    @objc private func onTap(_ recognizer: UITapGestureRecognizer) {
        guard recognizer.state == .ended, let map = mapView else { return }
        let point = map.convert(recognizer.location(in: map), toCoordinateFrom: map)
        emit("click", ["longitude": point.longitude, "latitude": point.latitude])
    }

    public func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer,
                                  shouldRecognizeSimultaneouslyWith otherGestureRecognizer: UIGestureRecognizer) -> Bool {
        return true
    }

    public func setMapCamera(_ lng: Double, _ lat: Double, _ level: Double) {
        guard lng.isFinite, lat.isFinite, level.isFinite else { return }
        longitude = lng
        latitude = min(max(lat, -85.051129), 85.051129)
        zoom = min(max(level, 0), 22)
        applyCamera()
    }

    private func applyCamera() {
        mapView?.setCenter(CLLocationCoordinate2D(latitude: latitude,
            longitude: longitude), zoomLevel: zoom, animated: false)
    }

    public func dispose() {
        eventListener = nil
        if let tap = tap { mapView?.removeGestureRecognizer(tap) }
        tap = nil
        mapView?.delegate = nil
        mapView?.removeFromSuperview()
        mapView = nil
    }
}
