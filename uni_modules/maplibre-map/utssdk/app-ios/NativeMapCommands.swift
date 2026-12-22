import UIKit
import CoreLocation
import CoreFoundation
import ImageIO
import MapLibre

// The string transport is private to UTS/native interop. The public API uses named methods.
typealias MapJSON = [String: Any]

struct MapCommandError: LocalizedError {
    let code: String
    let message: String
    var errorDescription: String? { message }
    init(_ message: String, code: String = "INVALID_ARGUMENT") {
        self.code = code
        self.message = message
    }
}

enum MapArguments {
    static func object(_ value: Any?, _ name: String) throws -> MapJSON {
        guard let object = value as? MapJSON else { throw MapCommandError("Expected object: \(name)") }
        return object
    }
    static func string(_ value: Any?, _ name: String) throws -> String {
        guard let string = value as? String, !string.isEmpty else { throw MapCommandError("Expected nonempty string: \(name)") }
        return string
    }
    static func id(_ value: Any?) throws -> String {
        let name = try string(value, "id")
        guard !name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty,
              !name.hasPrefix("org.maplibre.annotations") else { throw MapCommandError("Invalid or reserved id") }
        return name
    }
    static func number(_ value: Any?, _ name: String, fallback: Double? = nil) throws -> Double {
        if value == nil, let fallback = fallback { return fallback }
        guard let number = value as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID(),
              number.doubleValue.isFinite else { throw MapCommandError("Expected finite number: \(name)") }
        return number.doubleValue
    }
    static func bool(_ value: Any?, _ name: String) throws -> Bool {
        guard let number = value as? NSNumber, CFGetTypeID(number) == CFBooleanGetTypeID() else {
            throw MapCommandError("Expected boolean: \(name)")
        }
        return number.boolValue
    }
    static func pair(_ value: Any?, _ name: String) throws -> (Double, Double) {
        guard let array = value as? [Any], array.count == 2 else { throw MapCommandError("Expected coordinate pair: \(name)") }
        return (try number(array[0], name), try number(array[1], name))
    }
    static func options(_ value: Any?) throws -> MapJSON {
        if value == nil || value is NSNull { return [:] }
        return try object(value, "options")
    }
    static func url(_ value: Any?, _ name: String) throws -> URL {
        let raw = try string(value, name)
        guard let url = URL(string: raw), let scheme = url.scheme, !scheme.isEmpty else {
            throw MapCommandError("Expected absolute URL: \(name)")
        }
        return url
    }
    // Match the Android named method argument contract. Legacy execute keeps its original schema.
    static func normalize(_ command: String, _ args: MapJSON) throws -> MapJSON {
        var result = args
        switch command {
        case "addSource":
            result = try object(args["source"], "source")
            result["id"] = try id(args["id"])
        case "addLayer":
            result = try object(args["layer"], "layer")
            if let before = args["beforeId"], !(before is NSNull) { result["before"] = try id(before) }
        case "jumpTo", "easeTo":
            result = try options(args["options"])
            if let center = result["center"] {
                let (lng, lat) = try pair(center, "center")
                result["longitude"] = lng; result["latitude"] = lat
            }
        case "setGestures":
            result = try options(args["options"])
        case "fitBounds":
            guard let bounds = args["bounds"] as? [Any], bounds.count == 2 else {
                throw MapCommandError("Expected [[west,south],[east,north]]")
            }
            let (west, south) = try pair(bounds[0], "southwest")
            let (east, north) = try pair(bounds[1], "northeast")
            result = try options(args["options"])
            result["west"] = west; result["south"] = south
            result["east"] = east; result["north"] = north
        case "project":
            let (lng, lat) = try pair(args["lngLat"], "lngLat")
            result = ["longitude": lng, "latitude": lat]
        case "unproject", "queryRenderedFeatures":
            let (x, y) = try pair(args["point"], "point")
            result = try options(args["options"])
            result["x"] = x; result["y"] = y
        case "querySourceFeatures", "addImage":
            result = try options(args["options"])
            result["id"] = try id(args["id"])
            if command == "addImage" { result["base64"] = try string(args["base64"], "base64") }
            if let sourceLayer = result["sourceLayer"] { result["sourceLayers"] = [try string(sourceLayer, "sourceLayer")] }
        default: break
        }
        return result
    }
}

enum NativeMapCommands {
    static func response(_ payload: MapJSON) -> String {
        guard JSONSerialization.isValidJSONObject(payload),
              let data = try? JSONSerialization.data(withJSONObject: payload),
              let json = String(data: data, encoding: .utf8) else {
            return #"{"ok":false,"code":"SERIALIZATION_ERROR","message":"Unable to encode response"}"#
        }
        return json
    }

    static func error(_ code: String, _ message: String) -> String {
        response(["ok": false, "code": code, "message": message])
    }

    static func execute(_ map: MLNMapView, ready: Bool, _ command: String, _ json: String, direct: Bool) -> String {
        do {
            let value = try JSONSerialization.jsonObject(with: Data(json.utf8))
            let input = try MapArguments.object(value, "arguments")
            if command.hasPrefix("ext.") {
                return NativeMapExtensions.run(command, map, ready, json)
                    ?? error("UNSUPPORTED_COMMAND", "Extension not registered: " + command)
            }
            let args = direct ? try MapArguments.normalize(command, input) : input
            let result = NativeMapAdvanced.commands.contains(command) ? try NativeMapAdvanced.run(map,ready:ready,command,args) : try run(map, ready: ready, command, args)
            return response(["ok": true, "data": result])
        } catch let failure as MapCommandError {
            return error(failure.code, failure.message)
        } catch {
            return self.error("INVALID_OPERATION", error.localizedDescription)
        }
    }

    static func camera(_ map: MLNMapView) -> MapJSON {
        ["longitude": map.centerCoordinate.longitude, "latitude": map.centerCoordinate.latitude,
         "zoom": map.zoomLevel, "bearing": map.direction, "pitch": Double(map.camera.pitch)]
    }

    static func coordinate(_ lng: Double, _ lat: Double) throws -> CLLocationCoordinate2D {
        guard (-180...180).contains(lng), (-85.051129...85.051129).contains(lat) else {
            throw MapCommandError("Longitude/latitude outside Web Mercator range")
        }
        return CLLocationCoordinate2D(latitude: lat, longitude: lng)
    }

    private static func duration(_ args: MapJSON, fallback: Double = 300) throws -> Double {
        let ms = try MapArguments.number(args["duration"], "duration", fallback: fallback)
        guard (0...10000).contains(ms) else { throw MapCommandError("duration must be 0...10000 ms") }
        return ms / 1000
    }

    private static func point(_ map: MLNMapView, _ args: MapJSON) throws -> CGPoint {
        if args["longitude"] != nil || args["latitude"] != nil {
            let coordinate = try coordinate(MapArguments.number(args["longitude"], "longitude"),
                                            MapArguments.number(args["latitude"], "latitude"))
            return map.convert(coordinate, toPointTo: map)
        }
        let x = try MapArguments.number(args["x"], "x")
        let y = try MapArguments.number(args["y"], "y")
        return CGPoint(x: CGFloat(x) / map.contentScaleFactor, y: CGFloat(y) / map.contentScaleFactor)
    }

    private static func run(_ map: MLNMapView, ready: Bool, _ command: String, _ args: MapJSON) throws -> Any {
        switch command {
        case "getCamera": return camera(map)
        case "getBounds":
            let bounds = map.visibleCoordinateBounds
            return ["west": bounds.sw.longitude, "south": bounds.sw.latitude, "east": bounds.ne.longitude, "north": bounds.ne.latitude]
        case "project":
            let coordinate = try coordinate(MapArguments.number(args["longitude"], "longitude"),
                                            MapArguments.number(args["latitude"], "latitude"))
            let p = map.convert(coordinate, toPointTo: map)
            return ["x": Double(p.x * map.contentScaleFactor), "y": Double(p.y * map.contentScaleFactor)]
        case "unproject":
            let coordinate = map.convert(try point(map, args), toCoordinateFrom: map)
            return ["longitude": coordinate.longitude, "latitude": coordinate.latitude]
        case "jumpTo", "easeTo":
            guard map.bounds.width > 0, map.bounds.height > 0 else { throw MapCommandError("Map is not laid out", code: "MAP_NOT_READY") }
            let lng = try MapArguments.number(args["longitude"], "longitude", fallback: map.centerCoordinate.longitude)
            let lat = try MapArguments.number(args["latitude"], "latitude", fallback: map.centerCoordinate.latitude)
            let center = try coordinate(lng, lat)
            let zoom = min(22, max(0, try MapArguments.number(args["zoom"], "zoom", fallback: map.zoomLevel)))
            let pitch = CGFloat(min(60, max(0, try MapArguments.number(args["pitch"], "pitch", fallback: Double(map.camera.pitch)))))
            let angle = try MapArguments.number(args["bearing"], "bearing", fallback: map.direction)
            let heading = (angle.truncatingRemainder(dividingBy: 360) + 360).truncatingRemainder(dividingBy: 360)
            let altitude = MLNAltitudeForZoomLevel(zoom, pitch, lat, map.bounds.size)
            let camera = MLNMapCamera(lookingAtCenter: center, altitude: altitude, pitch: pitch, heading: heading)
            let seconds = command == "easeTo" ? try duration(args) : 0
            map.setCamera(camera, withDuration: seconds, animationTimingFunction: nil, completionHandler: nil)
            return true
        case "fitBounds":
            let west = try MapArguments.number(args["west"], "west"), east = try MapArguments.number(args["east"], "east")
            let south = try MapArguments.number(args["south"], "south"), north = try MapArguments.number(args["north"], "north")
            guard west < east, south < north else { throw MapCommandError("Expected non-antimeridian bounds") }
            let bounds = MLNCoordinateBoundsMake(try coordinate(west, south), try coordinate(east, north))
            let padding = CGFloat(try MapArguments.number(args["padding"], "padding", fallback: 32)) / map.contentScaleFactor
            guard padding >= 0, map.bounds.width > padding * 2, map.bounds.height > padding * 2 else {
                throw MapCommandError("Padding exceeds map dimensions")
            }
            let inset = UIEdgeInsets(top: padding, left: padding, bottom: padding, right: padding)
            // The SDK fit method chooses its own animation duration.
            let seconds = try duration(args, fallback: 0)
            map.setVisibleCoordinateBounds(bounds, edgePadding: inset, animated: seconds > 0, completionHandler: nil)
            return true
        case "setGestures":
            let scroll = try args["scroll"].map { try MapArguments.bool($0, "scroll") }
            let zoom = try args["zoom"].map { try MapArguments.bool($0, "zoom") }
            let rotate = try args["rotate"].map { try MapArguments.bool($0, "rotate") }
            let pitch = try args["pitch"].map { try MapArguments.bool($0, "pitch") }
            let doubleTap = try args["doubleTap"].map { try MapArguments.bool($0, "doubleTap") }
            let taps = (map.gestureRecognizers ?? []).compactMap { $0 as? UITapGestureRecognizer }
                .filter { $0.numberOfTapsRequired == 2 && $0.numberOfTouchesRequired == 1 }
            if doubleTap != nil && taps.isEmpty { throw MapCommandError("No double-tap recognizer", code: "UNSUPPORTED_ARGUMENT") }
            if let scroll = scroll { map.isScrollEnabled = scroll }
            if let zoom = zoom { map.isZoomEnabled = zoom }
            if let rotate = rotate { map.isRotateEnabled = rotate }
            if let pitch = pitch { map.isPitchEnabled = pitch }
            if let doubleTap = doubleTap { for tap in taps { tap.isEnabled = doubleTap && map.isZoomEnabled } }
            return true
        default: break
        }
        guard ready, let style = map.style else { throw MapCommandError("Wait for styleload", code: "STYLE_NOT_READY") }
        switch command {
        case "addSource": try NativeMapStyle.addSource(style, args); return true
        case "setGeoJSON":
            let source = try NativeMapStyle.source(style, args) as? MLNShapeSource
            guard let source = source else { throw MapCommandError("GeoJSON source not found", code: "INVALID_OPERATION") }
            source.shape = try NativeMapStyle.shape(args["data"])
            return true
        case "removeSource":
            let source = try NativeMapStyle.source(style, args)
            guard !style.layers.contains(where: { ($0 as? MLNForegroundStyleLayer)?.sourceIdentifier == source.identifier }) else {
                throw MapCommandError("Source still referenced by a layer", code: "INVALID_OPERATION")
            }
            style.removeSource(source)
            return true
        case "addLayer": try NativeMapStyle.addLayer(style, args); return true
        case "removeLayer": style.removeLayer(try NativeMapStyle.layer(style, args)); return true
        case "getSources": return style.sources.map { $0.identifier }.filter { !$0.hasPrefix("org.maplibre.annotations") }.sorted()
        case "getLayers": return style.layers.map { $0.identifier }.filter { !$0.hasPrefix("org.maplibre.annotations") }
        case "setPaintProperty", "setLayoutProperty":
            let layer = try NativeMapStyle.layer(style, args)
            let name = try MapArguments.string(args["name"], "name")
            try NativeMapStyleProperties.set(layer, name, args["value"], paint: command == "setPaintProperty")
            return true
        case "setFilter":
            guard let layer = try NativeMapStyle.layer(style, args) as? MLNVectorStyleLayer else {
                throw MapCommandError("Filter unsupported on this layer", code: "UNSUPPORTED_ARGUMENT")
            }
            layer.predicate = try NativeMapStyleProperties.predicate(args["filter"])
            return true
        case "addImage":
            try addImage(style, args); return true
        case "removeImage":
            let id = try MapArguments.id(args["id"])
            guard style.image(forName: id) != nil else { throw MapCommandError("Image not found", code: "INVALID_OPERATION") }
            style.removeImage(forName: id); return true
        case "queryRenderedFeatures":
            let layers = try args["layers"].map { value -> Set<String> in
                guard let list = value as? [String] else { throw MapCommandError("layers must be a string array") }
                return Set(list)
            }
            let predicate = try NativeMapStyleProperties.predicate(args["filter"])
            return featureCollection(map.visibleFeatures(at: try point(map, args), styleLayerIdentifiers: layers, predicate: predicate))
        case "querySourceFeatures":
            let source = try NativeMapStyle.source(style, args)
            let predicate = try NativeMapStyleProperties.predicate(args["filter"])
            if let geoJSON = source as? MLNShapeSource {
                return featureCollection(geoJSON.features(matching: predicate))
            }
            if let vector = source as? MLNVectorTileSource {
                guard let names = args["sourceLayers"] as? [String], !names.isEmpty else {
                    throw MapCommandError("Vector query requires sourceLayer")
                }
                return featureCollection(vector.features(sourceLayerIdentifiers: Set(names), predicate: predicate))
            }
            throw MapCommandError("Only GeoJSON and vector sources can be queried", code: "UNSUPPORTED_ARGUMENT")
        default: throw MapCommandError("Unsupported command: \(command)", code: "UNSUPPORTED_COMMAND")
        }
    }

    private static func featureCollection(_ features: [MLNFeature]) -> MapJSON {
        ["type": "FeatureCollection", "features": features.map { $0.geoJSONDictionary() }]
    }

    private static func addImage(_ style: MLNStyle, _ args: MapJSON) throws {
        let id = try MapArguments.id(args["id"])
        guard style.image(forName: id) == nil else { throw MapCommandError("Image already exists", code: "INVALID_OPERATION") }
        let encoded = try MapArguments.string(args["base64"], "base64")
        guard encoded.utf8.count <= 2_800_000 else { throw MapCommandError("Image must be at most 2 MB") }
        let body = encoded.range(of: "base64,").map { String(encoded[$0.upperBound...]) } ?? encoded
        guard let bytes = Data(base64Encoded: body), bytes.count <= 2_097_152,
              let source = CGImageSourceCreateWithData(bytes as CFData, nil),
              let type = CGImageSourceGetType(source),
              ["public.png", "public.jpeg", "org.webmproject.webp"].contains(type as String),
              let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [String: Any],
              let w = properties[kCGImagePropertyPixelWidth as String] as? NSNumber,
              let h = properties[kCGImagePropertyPixelHeight as String] as? NSNumber,
              (1...2048).contains(w.intValue), (1...2048).contains(h.intValue),
              let decoded = UIImage(data: bytes) else {
            throw MapCommandError("Expected PNG, JPEG or WebP up to 2048x2048 and 2 MB")
        }
        let sdf = try args["sdf"].map { try MapArguments.bool($0, "sdf") } ?? false
        style.setImage(decoded.withRenderingMode(sdf ? .alwaysTemplate : .alwaysOriginal), forName: id)
    }
}
