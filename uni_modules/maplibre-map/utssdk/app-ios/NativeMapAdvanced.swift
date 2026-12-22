import UIKit
import CoreLocation
import CoreFoundation
import MapLibre

enum NativeMapAdvanced {
    static let commands: Set<String> = [
        "getCenter","setCenter","getZoom","setZoom","getBearing","setBearing","getPitch","setPitch",
        "zoomIn","zoomOut","panTo","flyTo","stop","resetNorth","getMinZoom","setMinZoom","getMaxZoom","setMaxZoom",
        "getMinPitch","setMinPitch","getMaxPitch","setMaxPitch","getPadding","setPadding","getGestures",
        "isStyleLoaded","getStyleJSON","getStyleURL","hasSource","hasLayer","hasImage","getSource","getLayer",
        "setLayerZoomRange","getPaintProperty","getLayoutProperty","getFilter","queryRenderedFeaturesInBounds",
        "setFeatureState","getFeatureState","removeFeatureState","resetFeatureStates",
        "getClusterChildren","getClusterLeaves","getClusterExpansionZoom","setUserLocationEnabled",
        "isUserLocationEnabled","getUserLocation","setTileCacheEnabled","getTileCacheEnabled",
        "setPrefetchesTiles","getPrefetchesTiles","setCompassEnabled","isCompassEnabled",
        "setLogoEnabled","isLogoEnabled","setAttributionEnabled","isAttributionEnabled","setGeoJSONURL","updateImageSource","setUserTrackingMode","getUserTrackingMode"
    ]

    private static func move(_ map: MLNMapView, _ options: MapJSON, mode: String = "jump") throws -> Bool {
        guard map.bounds.width > 0, map.bounds.height > 0 else { throw MapCommandError("Map is not laid out", code:"MAP_NOT_READY") }
        let center: CLLocationCoordinate2D
        if let input = options["center"] {
            let (lng, lat) = try MapArguments.pair(input, "center")
            center = try NativeMapCommands.coordinate(lng,lat)
        } else { center = map.centerCoordinate }
        let zoom = min(map.maximumZoomLevel,max(map.minimumZoomLevel,try MapArguments.number(options["zoom"],"zoom",fallback:map.zoomLevel)))
        let pitch = min(map.maximumPitch,max(map.minimumPitch,CGFloat(try MapArguments.number(options["pitch"],"pitch",fallback:Double(map.camera.pitch)))))
        let angle = try MapArguments.number(options["bearing"],"bearing",fallback:map.direction)
        let heading = (angle.truncatingRemainder(dividingBy:360)+360).truncatingRemainder(dividingBy:360)
        let altitude = MLNAltitudeForZoomLevel(zoom,pitch,center.latitude,map.bounds.size)
        let camera = MLNMapCamera(lookingAtCenter:center,altitude:altitude,pitch:pitch,heading:heading)
        let ms = try MapArguments.number(options["duration"],"duration",fallback:300)
        guard (0...10000).contains(ms) else { throw MapCommandError("Invalid duration") }
        if mode=="fly", ms>0 { map.fly(to:camera,withDuration:ms/1000,completionHandler:nil) }
        else { map.setCamera(camera,withDuration:mode=="jump" ? 0:ms/1000,animationTimingFunction:nil,completionHandler:nil) }
        return true
    }
    private static func allowedLocation() -> Bool {
        let status = CLLocationManager.authorizationStatus()
        return status == .authorizedWhenInUse || status == .authorizedAlways
    }
    private static func stateId(_ input:Any?) throws -> String {
        if let id=input as? String, !id.isEmpty { return id }
        if let id=input as? NSNumber, CFGetTypeID(id) != CFBooleanGetTypeID(), id.doubleValue.isFinite { return id.stringValue }
        throw MapCommandError("Feature id must be a string or number")
    }
    private static func describe(_ layer: MLNStyleLayer) -> MapJSON {
        let type:String
        switch layer {
        case is MLNCircleStyleLayer: type="circle"
        case is MLNFillStyleLayer: type="fill"
        case is MLNLineStyleLayer: type="line"
        case is MLNSymbolStyleLayer: type="symbol"
        case is MLNRasterStyleLayer: type="raster"
        case is MLNHillshadeStyleLayer: type="hillshade"
        case is MLNFillExtrusionStyleLayer: type="fill-extrusion"
        case is MLNHeatmapStyleLayer: type="heatmap"
        case is MLNBackgroundStyleLayer: type="background"
        default:type="native"
        }
        return ["id":layer.identifier,"type":type,"source":(layer as? MLNForegroundStyleLayer)?.sourceIdentifier as Any? ?? NSNull(),
                "source-layer":(layer as? MLNVectorStyleLayer)?.sourceLayerIdentifier as Any? ?? NSNull(),
                "minzoom":layer.minimumZoomLevel,"maxzoom":layer.maximumZoomLevel,"visibility":layer.isVisible ? "visible":"none"]
    }
    private static func featureCollection(_ features:[MLNFeature]) -> MapJSON {
        ["type":"FeatureCollection","features":features.map{$0.geoJSONDictionary()}]
    }

    static func run(_ map:MLNMapView, ready:Bool, _ command:String, _ a:MapJSON) throws -> Any {
        switch command {
        case "getCenter":return [map.centerCoordinate.longitude,map.centerCoordinate.latitude]
        case "getZoom":return map.zoomLevel
        case "getBearing":return map.direction
        case "getPitch":return Double(map.camera.pitch)
        case "setCenter":return try move(map,["center":a["center"] ?? NSNull()])
        case "setZoom","setBearing","setPitch":
            let key=command=="setZoom" ? "zoom":command=="setBearing" ? "bearing":"pitch"
            return try move(map,[key:MapArguments.number(a["value"],"value")])
        case "zoomIn","zoomOut":
            var options=try MapArguments.options(a["options"])
            options["zoom"]=map.zoomLevel+(command=="zoomIn" ? 1:-1)
            return try move(map,options,mode:"ease")
        case "panTo":
            var options=try MapArguments.options(a["options"])
            options["center"]=a["center"] ?? NSNull()
            return try move(map,options,mode:"ease")
        case "flyTo":return try move(map,MapArguments.options(a["options"]),mode:"fly")
        case "stop":map.setCamera(map.camera,animated:false);return true
        case "resetNorth":map.resetNorth();return true
        case "getMinZoom":return map.minimumZoomLevel
        case "getMaxZoom":return map.maximumZoomLevel
        case "getMinPitch":return map.minimumPitch
        case "getMaxPitch":return map.maximumPitch
        case "setMinZoom":
            let n=try MapArguments.number(a["value"],"value");guard (0...map.maximumZoomLevel).contains(n) else {throw MapCommandError("Invalid minZoom")}
            map.minimumZoomLevel=n;return true
        case "setMaxZoom":
            let n=try MapArguments.number(a["value"],"value");guard (map.minimumZoomLevel...22).contains(n) else {throw MapCommandError("Invalid maxZoom")}
            map.maximumZoomLevel=n;return true
        case "setMinPitch":
            let n=CGFloat(try MapArguments.number(a["value"],"value"));guard (0...map.maximumPitch).contains(n) else {throw MapCommandError("Invalid minPitch")}
            map.minimumPitch=n;return true
        case "setMaxPitch":
            let n=CGFloat(try MapArguments.number(a["value"],"value"));guard (map.minimumPitch...60).contains(n) else {throw MapCommandError("Invalid maxPitch")}
            map.maximumPitch=n;return true
        case "getPadding":
            let p=map.contentInset;let scale=map.contentScaleFactor
            return ["left":p.left*scale,"top":p.top*scale,"right":p.right*scale,"bottom":p.bottom*scale]
        case "setPadding":
            let p=try MapArguments.object(a["padding"],"padding")
            let scale=map.contentScaleFactor
            let values=try ["top","left","bottom","right"].map { key -> CGFloat in
                let n=try MapArguments.number(p[key],key,fallback:0);guard (0...8192).contains(n) else {throw MapCommandError("Invalid padding")}
                return CGFloat(n)/scale
            }
            guard values[1]+values[3]<map.bounds.width,values[0]+values[2]<map.bounds.height else {throw MapCommandError("Padding exceeds map size")}
            map.contentInset=UIEdgeInsets(top:values[0],left:values[1],bottom:values[2],right:values[3]);return true
        case "getGestures":
            let doubleTap=(map.gestureRecognizers ?? []).compactMap{$0 as? UITapGestureRecognizer}
                .contains{$0.numberOfTapsRequired==2 && $0.numberOfTouchesRequired==1 && $0.isEnabled}
            return ["scroll":map.isScrollEnabled,"zoom":map.isZoomEnabled,"rotate":map.isRotateEnabled,"pitch":map.isPitchEnabled,"doubleTap":doubleTap]
        case "isStyleLoaded":return ready
        case "setTileCacheEnabled":map.tileCacheEnabled=try MapArguments.bool(a["enabled"],"enabled");return true
        case "getTileCacheEnabled":return map.tileCacheEnabled
        case "setPrefetchesTiles":map.prefetchesTiles=try MapArguments.bool(a["enabled"],"enabled");return true
        case "getPrefetchesTiles":return map.prefetchesTiles
        case "setCompassEnabled":map.showsCompassView=try MapArguments.bool(a["enabled"],"enabled");return true
        case "isCompassEnabled":return map.showsCompassView
        case "setLogoEnabled":map.showsLogoView=try MapArguments.bool(a["enabled"],"enabled");return true
        case "isLogoEnabled":return map.showsLogoView
        case "setAttributionEnabled":map.showsAttributionButton=try MapArguments.bool(a["enabled"],"enabled");return true
        case "isAttributionEnabled":return map.showsAttributionButton
        case "setUserLocationEnabled":
            let enabled=try MapArguments.bool(a["enabled"],"enabled")
            if enabled && !allowedLocation() { throw MapCommandError("Request foreground location permission in the app first",code:"PERMISSION_REQUIRED") }
            map.shouldRequestAuthorizationToUseLocationServices=false
            map.showsUserLocation=enabled;return true
        case "isUserLocationEnabled":return map.showsUserLocation
        case "setUserTrackingMode":
            guard allowedLocation(),map.showsUserLocation else {throw MapCommandError("Enable user location with app permission first",code:"PERMISSION_REQUIRED")}
            let mode=try MapArguments.string(a["mode"],"mode")
            switch mode{
            case "none":map.userTrackingMode = .none
            case "follow":map.userTrackingMode = .follow
            case "heading":map.userTrackingMode = .followWithHeading
            case "course":map.userTrackingMode = .followWithCourse
            default:throw MapCommandError("Unknown tracking mode")
            };return true
        case "getUserTrackingMode":
            switch map.userTrackingMode{
            case .none:return "none"
            case .follow:return "follow"
            case .followWithHeading:return "heading"
            case .followWithCourse:return "course"
            @unknown default:return "native"
            }
        case "getUserLocation":
            guard allowedLocation(),map.showsUserLocation,let l=map.userLocation?.location else{return NSNull()}
            return ["longitude":l.coordinate.longitude,"latitude":l.coordinate.latitude,"accuracy":l.horizontalAccuracy,
                    "timestamp":l.timestamp.timeIntervalSince1970*1000]
        default:break
        }
        guard ready,let style=map.style else {throw MapCommandError("Wait for styleload",code:"STYLE_NOT_READY")}
        switch command {
        case "getStyleJSON":return try JSONSerialization.jsonObject(with:Data(style.styleJSON.utf8))
        case "getStyleURL":return map.styleURL?.absoluteString as Any? ?? NSNull()
        case "hasSource":return style.source(withIdentifier:try MapArguments.id(a["id"])) != nil
        case "hasLayer":return style.layer(withIdentifier:try MapArguments.id(a["id"])) != nil
        case "hasImage":return style.image(forName:try MapArguments.id(a["id"])) != nil
        case "getSource":
            let source=try NativeMapStyle.source(style,a);let type:String;let url:URL?
            switch source {
            case let geo as MLNShapeSource:type="geojson";url=geo.url
            case let vector as MLNVectorTileSource:type="vector";url=vector.configurationURL
            case let dem as MLNRasterDEMSource:type="raster-dem";url=dem.configurationURL
            case let raster as MLNRasterTileSource:type="raster";url=raster.configurationURL
            case let image as MLNImageSource:type="image";url=image.url
            default:type="native";url=nil
            }
            return ["id":source.identifier,"type":type,"url":url?.absoluteString as Any? ?? NSNull()]
        case "setGeoJSONURL":
            guard let geo=try NativeMapStyle.source(style,a) as? MLNShapeSource else{throw MapCommandError("GeoJSON source required")}
            geo.url=try MapArguments.url(a["url"],"url");return true
        case "updateImageSource":
            guard let image=try NativeMapStyle.source(style,a) as? MLNImageSource else{throw MapCommandError("Image source required")}
            let quad:MLNCoordinateQuad?=try a["coordinates"].flatMap { $0 is NSNull ? nil:try NativeMapStyle.imageQuad($0)}
            image.url=try MapArguments.url(a["url"],"url")
            if let quad=quad {image.coordinates=quad};return true
        case "getLayer":return describe(try NativeMapStyle.layer(style,a))
        case "getPaintProperty","getLayoutProperty":
            return try NativeMapStyleProperties.read(NativeMapStyle.layer(style,a),MapArguments.string(a["name"],"name"),paint:command=="getPaintProperty")
        case "getFilter":
            guard let layer=try NativeMapStyle.layer(style,a) as? MLNVectorStyleLayer else {throw MapCommandError("Layer has no filter",code:"UNSUPPORTED_ARGUMENT")}
            return layer.predicate?.mgl_jsonExpressionObject ?? NSNull()
        case "setLayerZoomRange":
            let layer=try NativeMapStyle.layer(style,a)
            let min=try MapArguments.number(a["minzoom"],"minzoom"),max=try MapArguments.number(a["maxzoom"],"maxzoom")
            guard (0...25).contains(min),(min...25).contains(max) else{throw MapCommandError("Invalid zoom range")}
            layer.minimumZoomLevel=Float(min);layer.maximumZoomLevel=Float(max);return true
        case "queryRenderedFeaturesInBounds":
            guard let bounds=a["bounds"] as? [Any],bounds.count==2 else{throw MapCommandError("Expected two screen points")}
            let (x1,y1)=try MapArguments.pair(bounds[0],"bounds[0]"),(x2,y2)=try MapArguments.pair(bounds[1],"bounds[1]")
            let scale=map.contentScaleFactor
            let rect=CGRect(x:CGFloat(min(x1,x2))/scale,y:CGFloat(min(y1,y2))/scale,width:CGFloat(abs(x1-x2))/scale,height:CGFloat(abs(y1-y2))/scale)
            let opts=try MapArguments.options(a["options"])
            let layers=try opts["layers"].map { value -> Set<String> in
                guard let names=value as? [String] else{throw MapCommandError("layers must be a string array")};return Set(names)
            }
            return featureCollection(map.visibleFeatures(in:rect,styleLayerIdentifiers:layers,predicate:try NativeMapStyleProperties.predicate(opts["filter"])))
        case "setFeatureState","getFeatureState","removeFeatureState":
            let target=try MapArguments.object(a["target"],"target")
            let id=try stateId(target["id"])
            let source=try NativeMapStyle.source(style,["id":MapArguments.id(target["source"])])
            let key=a["key"] as? String
            let state=command=="setFeatureState" ? try MapArguments.object(a["state"],"state"):[:]
            if let geo=source as? MLNShapeSource {
                if command=="setFeatureState" {return geo.setFeatureState(featureID:id,state:state)}
                if command=="getFeatureState" {return geo.featureState(featureID:id) ?? [:]}
                if let key=key {return geo.removeFeatureState(featureID:id,stateKey:key)}
                return geo.removeFeatureState(featureID:id)
            }
            if let vector=source as? MLNVectorTileSource {
                let sl=try MapArguments.string(target["sourceLayer"],"sourceLayer")
                if command=="setFeatureState" {return vector.setFeatureState(sourceLayerID:sl,featureID:id,state:state)}
                if command=="getFeatureState" {return vector.featureState(sourceLayerID:sl,featureID:id) ?? [:]}
                if let key=key {return vector.removeFeatureState(sourceLayerID:sl,featureID:id,stateKey:key)}
                return vector.removeFeatureState(sourceLayerID:sl,featureID:id)
            }
            throw MapCommandError("Feature state requires GeoJSON or vector source",code:"UNSUPPORTED_ARGUMENT")
        case "resetFeatureStates":
            let source=try NativeMapStyle.source(style,a)
            if let geo=source as? MLNShapeSource {return geo.resetFeatureStates()}
            if let vector=source as? MLNVectorTileSource {return vector.resetFeatureStates(sourceLayerID:try MapArguments.string(a["sourceLayer"],"sourceLayer"))}
            throw MapCommandError("Feature state requires GeoJSON or vector source",code:"UNSUPPORTED_ARGUMENT")
        case "getClusterChildren","getClusterLeaves","getClusterExpansionZoom":
            guard let source=try NativeMapStyle.source(style,a) as? MLNShapeSource else{throw MapCommandError("GeoJSON source required")}
            let clusterId=try MapArguments.number(a["clusterId"],"clusterId")
            guard clusterId>=0,clusterId<=4294967295,clusterId.rounded()==clusterId else{throw MapCommandError("Invalid clusterId")}
            guard let cluster=source.features(matching:nil).compactMap({$0 as? MLNPointFeatureCluster}).first(where:{Double($0.clusterIdentifier)==clusterId}) else{
                throw MapCommandError("Cluster not found in loaded tiles",code:"INVALID_OPERATION")
            }
            if command=="getClusterChildren" {return featureCollection(source.children(of:cluster))}
            if command=="getClusterExpansionZoom" {return source.zoomLevel(forExpanding:cluster)}
            let limit=try MapArguments.number(a["limit"],"limit",fallback:100),offset=try MapArguments.number(a["offset"],"offset",fallback:0)
            guard (1...1000).contains(limit),(0...Double(Int32.max)).contains(offset),limit.rounded()==limit,offset.rounded()==offset else{
                throw MapCommandError("Invalid cluster pagination")
            }
            return featureCollection(source.leaves(of:cluster,offset:UInt(offset),limit:UInt(limit)))
        default:throw MapCommandError("Unsupported command: "+command,code:"UNSUPPORTED_COMMAND")
        }
    }
}
