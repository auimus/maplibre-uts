import UIKit
import CoreLocation
import MapLibre

enum NativeMapStyle {
    static func source(_ style: MLNStyle, _ args: MapJSON) throws -> MLNSource {
        let id = try MapArguments.id(args["id"])
        guard let source = style.source(withIdentifier: id) else {
            throw MapCommandError("Source not found: \(id)", code: "INVALID_OPERATION")
        }
        return source
    }

    static func layer(_ style: MLNStyle, _ args: MapJSON) throws -> MLNStyleLayer {
        let id = try MapArguments.id(args["id"])
        guard let layer = style.layer(withIdentifier: id) else {
            throw MapCommandError("Layer not found: \(id)", code: "INVALID_OPERATION")
        }
        return layer
    }

    static func shape(_ value: Any?) throws -> MLNShape {
        let object = try MapArguments.object(value, "GeoJSON data")
        guard let kind = object["type"] as? String,
              ["FeatureCollection", "Feature", "Point", "MultiPoint", "LineString", "MultiLineString",
               "Polygon", "MultiPolygon", "GeometryCollection"].contains(kind) else {
            throw MapCommandError("Expected GeoJSON object")
        }
        let data = try JSONSerialization.data(withJSONObject: object)
        guard let shape = try? MLNShape(data: data, encoding: String.Encoding.utf8.rawValue) else {
            throw MapCommandError("Unable to decode GeoJSON")
        }
        return shape
    }

    static func addSource(_ style: MLNStyle, _ args: MapJSON) throws {
        let id = try MapArguments.id(args["id"])
        guard style.source(withIdentifier: id) == nil else { throw MapCommandError("Source already exists: \(id)", code: "INVALID_OPERATION") }
        let kind = try MapArguments.string(args["type"], "source type")
        let source: MLNSource
        switch kind {
        case "geojson":
            var options: [MLNShapeSourceOption: Any] = [:]
            let booleanOptions: [(String, MLNShapeSourceOption)] = [
                ("cluster", .clustered), ("lineMetrics", .lineDistanceMetrics)
            ]
            for (key, option) in booleanOptions {
                if let value = args[key] { options[option] = try MapArguments.bool(value, key) }
            }
            let numericOptions: [(String, MLNShapeSourceOption)] = [
                ("clusterRadius", .clusterRadius), ("clusterMinPoints", .clusterMinPoints),
                ("clusterMaxZoom", .maximumZoomLevelForClustering), ("maxzoom", .maximumZoomLevel),
                ("minzoom", .minimumZoomLevel), ("buffer", .buffer), ("tolerance", .simplificationTolerance)
            ]
            for (key, option) in numericOptions {
                if let value = args[key] {
                    let number = try MapArguments.number(value, key)
                    guard number >= 0, number <= (key.contains("Zoom") || key.contains("zoom") ? 25 : 65535) else {
                        throw MapCommandError("Invalid GeoJSON source option: \(key)")
                    }
                    options[option] = NSNumber(value: number)
                }
            }
            if args["data"] is String {
                source = MLNShapeSource(identifier: id, url: try MapArguments.url(args["data"], "data URL"), options: options)
            } else {
                source = MLNShapeSource(identifier: id, shape: try shape(args["data"]), options: options)
            }
        case "image":
            source = MLNImageSource(identifier:id,coordinateQuad:try imageQuad(args["coordinates"]),url:try MapArguments.url(args["url"],"url"))
        case "vector", "raster", "raster-dem":
            let tileSize = try MapArguments.number(args["tileSize"], "tileSize", fallback: 512)
            guard [256, 512].contains(tileSize) else { throw MapCommandError("tileSize must be 256 or 512") }
            if args["url"] != nil {
                let url = try MapArguments.url(args["url"], "url")
                if kind == "vector" { source = MLNVectorTileSource(identifier: id, configurationURL: url) }
                else if kind=="raster-dem" {source=MLNRasterDEMSource(identifier:id,configurationURL:url,tileSize:CGFloat(tileSize))}
                else { source = MLNRasterTileSource(identifier: id, configurationURL: url, tileSize: CGFloat(tileSize)) }
            } else {
                guard let tiles = args["tiles"] as? [String], !tiles.isEmpty, tiles.allSatisfy({ !$0.isEmpty }) else {
                    throw MapCommandError("Expected nonempty tile URL templates")
                }
                var options: [MLNTileSourceOption: Any] = [:]
                let minimum = try MapArguments.number(args["minzoom"], "minzoom", fallback: 0)
                let maximum = try MapArguments.number(args["maxzoom"], "maxzoom", fallback: 22)
                guard minimum >= 0, maximum >= minimum, maximum <= 25 else { throw MapCommandError("Invalid tile zoom range") }
                if args["minzoom"] != nil { options[.minimumZoomLevel] = NSNumber(value: minimum) }
                if args["maxzoom"] != nil { options[.maximumZoomLevel] = NSNumber(value: maximum) }
                if let scheme = args["scheme"] {
                    let name = try MapArguments.string(scheme, "scheme")
                    guard name == "xyz" || name == "tms" else { throw MapCommandError("scheme must be xyz or tms") }
                    options[.tileCoordinateSystem] = NSNumber(value: name == "tms" ? 1 : 0)
                }
                if let attribution = args["attribution"] { options[.attributionHTMLString] = try MapArguments.string(attribution, "attribution") }
                if kind == "vector" {
                    source = MLNVectorTileSource(identifier: id, tileURLTemplates: tiles, options: options)
                } else {
                    options[.tileSize] = NSNumber(value: tileSize)
                    if kind=="raster-dem" {
                        if let encoding=args["encoding"] as? String {
                            guard encoding=="mapbox"||encoding=="terrarium" else{throw MapCommandError("Invalid DEM encoding")}
                            options[MLNTileSourceOption(rawValue:"MLNTileSourceOptionDEMEncoding")]=NSNumber(value:encoding=="terrarium" ? 1:0)
                        }
                        source=MLNRasterDEMSource(identifier:id,tileURLTemplates:tiles,options:options)
                    } else {source = MLNRasterTileSource(identifier: id, tileURLTemplates: tiles, options: options)}
                }
            }
        default:
            throw MapCommandError("Unsupported source type: \(kind)", code: "UNSUPPORTED_ARGUMENT")
        }
        style.addSource(source)
    }

    static func imageQuad(_ value:Any?) throws -> MLNCoordinateQuad {
        guard let coordinates=value as? [Any],coordinates.count==4 else{throw MapCommandError("Expected four image corners")}
        let corners=try coordinates.map { value -> CLLocationCoordinate2D in
            let(lng,lat)=try MapArguments.pair(value,"image corner")
            return try NativeMapCommands.coordinate(lng,lat)
        }
        // GL order TL,TR,BR,BL -> iOS TL,BL,BR,TR.
        return MLNCoordinateQuadMake(corners[0],corners[3],corners[2],corners[1])
    }

    static func addLayer(_ style: MLNStyle, _ args: MapJSON) throws {
        let id = try MapArguments.id(args["id"])
        guard style.layer(withIdentifier: id) == nil else { throw MapCommandError("Layer already exists: \(id)", code: "INVALID_OPERATION") }
        let kind = try MapArguments.string(args["type"], "layer type")
        var sibling: MLNStyleLayer?
        if let before = args["before"], !(before is NSNull) {
            let name = try MapArguments.id(before)
            guard let target = style.layer(withIdentifier: name) else { throw MapCommandError("Insertion target not found: \(name)", code: "INVALID_OPERATION") }
            sibling = target
        }
        let layer: MLNStyleLayer
        if kind == "background" {
            layer = MLNBackgroundStyleLayer(identifier: id)
        } else {
            let sourceName = try MapArguments.id(args["source"])
            guard let source = style.source(withIdentifier: sourceName) else {
                throw MapCommandError("Source not found: \(sourceName)", code: "INVALID_OPERATION")
            }
            if kind == "raster" {
                guard (source is MLNRasterTileSource && !(source is MLNRasterDEMSource)) || source is MLNImageSource else { throw MapCommandError("Raster layer requires raster or image source") }
                layer = MLNRasterStyleLayer(identifier: id, source: source)
            } else if kind=="hillshade" {
                guard source is MLNRasterDEMSource else{throw MapCommandError("Hillshade requires raster-dem")}
                layer=MLNHillshadeStyleLayer(identifier:id,source:source)
            } else {
                guard source is MLNShapeSource || source is MLNVectorTileSource else { throw MapCommandError("Vector layer requires GeoJSON or vector source") }
                switch kind {
                case "circle": layer = MLNCircleStyleLayer(identifier: id, source: source)
                case "line": layer = MLNLineStyleLayer(identifier: id, source: source)
                case "fill": layer = MLNFillStyleLayer(identifier: id, source: source)
                case "symbol": layer = MLNSymbolStyleLayer(identifier: id, source: source)
                case "fill-extrusion": layer = MLNFillExtrusionStyleLayer(identifier: id, source: source)
                case "heatmap": layer = MLNHeatmapStyleLayer(identifier: id, source: source)
                default: throw MapCommandError("Unsupported layer type: \(kind)", code: "UNSUPPORTED_ARGUMENT")
                }
                if source is MLNVectorTileSource, args["source-layer"] == nil {
                    throw MapCommandError("Vector tile layer requires source-layer")
                }
            }
        }
        if let value = args["source-layer"] {
            guard let vectorLayer = layer as? MLNVectorStyleLayer else {
                throw MapCommandError("source-layer is unsupported for \(kind)", code: "UNSUPPORTED_ARGUMENT")
            }
            vectorLayer.sourceLayerIdentifier = try MapArguments.string(value, "source-layer")
        }
        let minZoom = try MapArguments.number(args["minzoom"], "minzoom", fallback: 0)
        let maxZoom = try MapArguments.number(args["maxzoom"], "maxzoom", fallback: 25)
        guard minZoom >= 0, maxZoom >= minZoom, maxZoom <= 25 else { throw MapCommandError("Invalid layer zoom range") }
        if args["minzoom"] != nil { layer.minimumZoomLevel = Float(minZoom) }
        if args["maxzoom"] != nil { layer.maximumZoomLevel = Float(maxZoom) }
        if args["filter"] != nil {
            guard let vectorLayer = layer as? MLNVectorStyleLayer else {
                throw MapCommandError("filter is unsupported for \(kind)", code: "UNSUPPORTED_ARGUMENT")
            }
            vectorLayer.predicate = try NativeMapStyleProperties.predicate(args["filter"])
        }
        // Configure the not-yet-attached layer first, so invalid property names do not add a partial layer.
        for (name, paint) in [("paint", true), ("layout", false)] {
            if let object = args[name] {
                for (key, value) in try MapArguments.object(object, name) {
                    try NativeMapStyleProperties.set(layer, key, value, paint: paint)
                }
            }
        }
        if let sibling = sibling { style.insertLayer(layer, below: sibling) }
        else { style.addLayer(layer) }
    }
}
