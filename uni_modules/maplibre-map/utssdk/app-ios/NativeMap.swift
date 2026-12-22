import UIKit
import CoreLocation
import MapLibre

/// One native map per component. All mutations happen on the main thread.
public class NativeMap: UIView {
    private var mapView: MLNMapView?
    private var styleURLString = ""

    public override init(frame: CGRect) {
        super.init(frame: frame)
        let map = MLNMapView(frame: bounds)
        map.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        addSubview(map)
        mapView = map
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("init(coder:) is unsupported") }

    public func setMapStyle(_ url: String) {
        guard let map = mapView, let parsed = URL(string: url),
              !url.isEmpty, styleURLString != url else { return }
        styleURLString = url
        map.styleURL = parsed
    }

    public func setMapCamera(_ lng: Double, _ lat: Double, _ level: Double) {
        guard lng.isFinite, lat.isFinite, level.isFinite else { return }
        mapView?.setCenter(CLLocationCoordinate2D(latitude: min(max(lat, -85.051129), 85.051129),
            longitude: lng), zoomLevel: min(max(level, 0), 22), animated: false)
    }

    public func dispose() {
        mapView?.delegate = nil
        mapView?.removeFromSuperview()
        mapView = nil
    }
}
