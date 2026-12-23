import UIKit
import CoreLocation
import MapLibre

/// One native map per component. All mutations and bridge events happen on the main thread.
public class NativeMap: UIView, MLNMapViewDelegate, UIGestureRecognizerDelegate {
    private var mapView: MLNMapView?
    private var styleURLString = ""
    private var ready = false
    private var styleRequested = false
    private var disposed = false
    private var longitude = 0.0
    private var latitude = 0.0
    private var zoom = 1.0
    private lazy var offline = NativeMapOffline { [weak self] type, data in self?.emit(type,data) }
    private var eventListener: ((String, String) -> Void)?
    private var tap: UITapGestureRecognizer?
    private var longPress: UILongPressGestureRecognizer?

    public override init(frame: CGRect) {
        super.init(frame: frame)
        let map = MLNMapView(frame: bounds)
        map.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        addSubview(map)
        mapView = map
        map.delegate = self
        map.shouldRequestAuthorizationToUseLocationServices = false
        let recognizer = UITapGestureRecognizer(target: self, action: #selector(onTap(_:)))
        recognizer.cancelsTouchesInView = false
        recognizer.delegate = self
        for case let doubleTap as UITapGestureRecognizer in map.gestureRecognizers ?? [] where doubleTap.numberOfTapsRequired == 2 {
            recognizer.require(toFail: doubleTap)
        }
        map.addGestureRecognizer(recognizer)
        tap = recognizer
        let press = UILongPressGestureRecognizer(target: self, action: #selector(onLongPress(_:)))
        press.cancelsTouchesInView = false
        press.delegate = self
        map.addGestureRecognizer(press)
        longPress = press
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("init(coder:) is unsupported") }

    private func onMain(_ work: @escaping () -> Void) {
        if Thread.isMainThread { work() } else { DispatchQueue.main.async(execute: work) }
    }

    public func setMapStyle(_ url: String) {
        onMain { [weak self] in
            guard let self = self, !self.disposed, let map = self.mapView else { return }
            guard let parsed = URL(string: url), parsed.scheme != nil, !url.isEmpty else {
                self.emit("error", ["code": "INVALID_ARGUMENT", "message": "Invalid style URL"])
                return
            }
            if self.styleURLString == url && self.ready { return }
            self.styleURLString = url
            self.ready = false
            self.styleRequested = true
            map.styleURL = parsed
        }
    }

    public func setMapStyleJSON(_ json: String) {
        onMain { [weak self] in
            guard let self = self, !self.disposed, let map = self.mapView else { return }
            guard let data = json.data(using: .utf8),
                  let style = (try? JSONSerialization.jsonObject(with: data)) as? MapJSON,
                  style["version"] as? Int == 8,
                  style["sources"] is MapJSON, style["layers"] is [Any] else {
                self.emit("error", ["code": "INVALID_ARGUMENT", "message": "Invalid style JSON"])
                return
            }
            self.styleURLString = ""
            self.ready = false
            self.styleRequested = true
            map.styleJSON = json
        }
    }

    public func setEventListener(_ callback: @escaping (String, String) -> Void) {
        onMain { [weak self] in
            guard let self = self, !self.disposed else { return }
            self.eventListener = callback
            // Avoid firing during the UTS constructor before its adapter has been assigned.
            DispatchQueue.main.async { [weak self] in self?.emit("mapready") }
        }
    }

    private func emit(_ type: String, _ payload: MapJSON = [:]) {
        guard !disposed, let listener = eventListener,
              let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else { return }
        listener(type, json)
    }

    public func mapView(_ mapView: MLNMapView, didFinishLoading style: MLNStyle) {
        guard !disposed, styleRequested, self.mapView === mapView else { return }
        ready = true
        applyCamera()
        emit("styleload")
    }

    public func mapViewDidFailLoadingMap(_ mapView: MLNMapView, withError error: Error) {
        guard !disposed, styleRequested, self.mapView === mapView else { return }
        ready = false
        emit("error", ["message": error.localizedDescription])
    }

    public func mapView(_ mapView: MLNMapView, regionWillChangeWith reason: MLNCameraChangeReason, animated: Bool) {
        guard ready else { return }
        emit("cameramovestart", ["reason": reason.rawValue])
    }

    public func mapView(_ mapView: MLNMapView, regionDidChangeAnimated animated: Bool) {
        guard ready else { return }
        let center = mapView.centerCoordinate
        longitude = center.longitude
        latitude = center.latitude
        zoom = mapView.zoomLevel
        emit("cameraidle", NativeMapCommands.camera(mapView))
    }

    private func emitGesture(_ type: String, _ recognizer: UIGestureRecognizer) {
        guard ready, let map = mapView else { return }
        let point = recognizer.location(in: map)
        let coordinate = map.convert(point, toCoordinateFrom: map)
        emit(type, ["longitude": coordinate.longitude, "latitude": coordinate.latitude,
                    "x": Double(point.x * map.contentScaleFactor), "y": Double(point.y * map.contentScaleFactor)])
    }

    @objc private func onTap(_ recognizer: UITapGestureRecognizer) {
        if recognizer.state == .ended { emitGesture("click", recognizer) }
    }

    @objc private func onLongPress(_ recognizer: UILongPressGestureRecognizer) {
        if recognizer.state == .began { emitGesture("longclick", recognizer) }
    }

    public func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer,
                                  shouldRecognizeSimultaneouslyWith otherGestureRecognizer: UIGestureRecognizer) -> Bool {
        true
    }

    public func setMapCamera(_ lng: Double, _ lat: Double, _ level: Double) {
        onMain { [weak self] in
            guard let self = self, !self.disposed, lng.isFinite, lat.isFinite, level.isFinite else { return }
            self.longitude = lng
            self.latitude = min(max(lat, -85.051129), 85.051129)
            self.zoom = min(max(level, 0), 22)
            self.applyCamera()
        }
    }

    private func applyCamera() {
        mapView?.setCenter(CLLocationCoordinate2D(latitude: latitude, longitude: longitude), zoomLevel: zoom, animated: false)
    }

    // Borrowed SDK handles; no lifecycle ownership transfers to the caller.
    public func nativeMapObject() -> MLNMapView? {
        Thread.isMainThread && !disposed ? mapView : nil
    }

    public func nativeStyleObject() -> MLNStyle? {
        Thread.isMainThread && !disposed && ready ? mapView?.style : nil
    }

    private func call(_ command: String, _ args: String, direct: Bool) -> String {
        guard Thread.isMainThread else { return NativeMapCommands.error("WRONG_THREAD", "Use async methods from the JS bridge") }
        guard !disposed else { return NativeMapCommands.error("MAP_DISPOSED", "Map was disposed") }
        if NativeMapOffline.commands.contains(command) { return offline.execute(command,args) }
        guard let map = mapView else { return NativeMapCommands.error("MAP_NOT_READY", "Wait for mapready") }
        return NativeMapCommands.execute(map, ready: ready, command, args, direct: direct)
    }

    public func execute(_ command: String, _ args: String) -> String {
        call(command, args, direct: false)
    }

    public func executeDirect(_ command: String, _ args: String) -> String {
        call(command, args, direct: true)
    }

    private func enqueue(_ command: String, _ args: String, _ requestId: String, direct: Bool) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, !self.disposed else { return }
            let json = self.call(command, args, direct: direct)
            guard let response = (try? JSONSerialization.jsonObject(with: Data(json.utf8))) as? MapJSON else { return }
            self.emit("commandresult", ["requestId": requestId, "response": response])
        }
    }

    public func executeAsync(_ command: String, _ args: String, _ requestId: String) {
        enqueue(command, args, requestId, direct: false)
    }

    // Portable calls use a completion on all backends, including Native.
    public func executePortable(_ command: String, _ args: String, _ callback: @escaping (String) -> Void) {
        onMain { [weak self] in
            guard let self = self, !self.disposed else { callback(NativeMapCommands.error("MAP_DISPOSED","Map was disposed")); return }
            do {
                let a=try MapArguments.object(JSONSerialization.jsonObject(with:Data(args.utf8)),"arguments")
                switch command {
                case "getBackend": callback(NativeMapCommands.response(["ok":true,"data":"native"]))
                case "getCapabilities": callback(NativeMapCommands.response(["ok":true,"data":["backend":"native","supported":PortableCapabilities.methods,"unsupported":[]]]))
                case "setStyle": self.setMapStyle(try MapArguments.string(a["url"],"url")); callback(NativeMapCommands.response(["ok":true,"data":true]))
                case "setStyleObject":
                    let style=try MapArguments.object(a["style"],"style")
                    guard style["version"] as? Int == 8,style["sources"] is MapJSON,style["layers"] is [Any] else {throw MapCommandError("Invalid Style Spec v8")}
                    let data=try JSONSerialization.data(withJSONObject:style)
                    self.setMapStyleJSON(String(decoding:data,as:UTF8.self));callback(NativeMapCommands.response(["ok":true,"data":true]))
                case "setCamera":
                    self.setMapCamera(try MapArguments.number(a["lng"],"lng"),try MapArguments.number(a["lat"],"lat"),try MapArguments.number(a["zoom"],"zoom"))
                    callback(NativeMapCommands.response(["ok":true,"data":true]))
                default: callback(self.executeDirect(command,args))
                }
            } catch {callback(NativeMapCommands.error("INVALID_ARGUMENT",error.localizedDescription))}
        }
    }

    public func executeDirectAsync(_ command: String, _ args: String) -> String {
        let id = UUID().uuidString
        DispatchQueue.main.async { [weak self] in
            guard let self=self,!self.disposed else{return}
            self.executePortable(command,args){[weak self] json in
                guard let self=self,let response=(try? JSONSerialization.jsonObject(with:Data(json.utf8))) as? MapJSON else{return}
                self.emit("commandresult",["requestId":id,"response":response])
            }
        }
        return id
    }

    public func dispose() {
        // Retain self until cleanup on main has completed.
        onMain {
            guard !self.disposed else { return }
            self.disposed = true
            self.offline.dispose()
            self.ready = false
            self.eventListener = nil
            if let tap = self.tap { self.mapView?.removeGestureRecognizer(tap) }
            if let press = self.longPress { self.mapView?.removeGestureRecognizer(press) }
            self.tap = nil
            self.longPress = nil
            self.mapView?.delegate = nil
            self.mapView?.removeFromSuperview()
            self.mapView = nil
        }
    }
}
