import UIKit
import CoreFoundation
import MapLibre

/// Explicit, version-checked setters. Never send a user-defined KVC key to an Objective-C object.
enum NativeMapStyleProperties {
    static func set(_ layer: MLNStyleLayer, _ name: String, _ value: Any?, paint: Bool) throws {
        if name == "visibility", !paint {
            let visibility = try MapArguments.string(value, "visibility")
            guard visibility == "visible" || visibility == "none" else { throw MapCommandError("Invalid visibility") }
            layer.isVisible = visibility == "visible"
            return
        }
        switch (name, layer) {
        case ("background-color", let target as MLNBackgroundStyleLayer) where paint == true: target.backgroundColor = try expression(value, "color")
        case ("background-opacity", let target as MLNBackgroundStyleLayer) where paint == true: target.backgroundOpacity = try expression(value, "unit")
        case ("background-pattern", let target as MLNBackgroundStyleLayer) where paint == true: target.backgroundPattern = try expression(value, "string")
        case ("circle-radius", let target as MLNCircleStyleLayer) where paint == true: target.circleRadius = try expression(value, "positive", dataDriven: true)
        case ("circle-color", let target as MLNCircleStyleLayer) where paint == true: target.circleColor = try expression(value, "color", dataDriven: true)
        case ("circle-opacity", let target as MLNCircleStyleLayer) where paint == true: target.circleOpacity = try expression(value, "unit", dataDriven: true)
        case ("circle-blur", let target as MLNCircleStyleLayer) where paint == true: target.circleBlur = try expression(value, "positive", dataDriven: true)
        case ("circle-stroke-color", let target as MLNCircleStyleLayer) where paint == true: target.circleStrokeColor = try expression(value, "color", dataDriven: true)
        case ("circle-stroke-width", let target as MLNCircleStyleLayer) where paint == true: target.circleStrokeWidth = try expression(value, "positive", dataDriven: true)
        case ("circle-stroke-opacity", let target as MLNCircleStyleLayer) where paint == true: target.circleStrokeOpacity = try expression(value, "unit", dataDriven: true)
        case ("circle-sort-key", let target as MLNCircleStyleLayer) where paint == false: target.circleSortKey = try expression(value, "number")
        case ("circle-pitch-alignment", let target as MLNCircleStyleLayer) where paint == true: target.circlePitchAlignment = try expression(value, "enum:map,viewport")
        case ("circle-pitch-scale", let target as MLNCircleStyleLayer) where paint == true: target.circleScaleAlignment = try expression(value, "enum:map,viewport")
        case ("line-color", let target as MLNLineStyleLayer) where paint == true: target.lineColor = try expression(value, "color", dataDriven: true)
        case ("line-opacity", let target as MLNLineStyleLayer) where paint == true: target.lineOpacity = try expression(value, "unit", dataDriven: true)
        case ("line-width", let target as MLNLineStyleLayer) where paint == true: target.lineWidth = try expression(value, "positive", dataDriven: true)
        case ("line-gap-width", let target as MLNLineStyleLayer) where paint == true: target.lineGapWidth = try expression(value, "positive", dataDriven: true)
        case ("line-blur", let target as MLNLineStyleLayer) where paint == true: target.lineBlur = try expression(value, "positive", dataDriven: true)
        case ("line-offset", let target as MLNLineStyleLayer) where paint == true: target.lineOffset = try expression(value, "number", dataDriven: true)
        case ("line-pattern", let target as MLNLineStyleLayer) where paint == true: target.linePattern = try expression(value, "string", dataDriven: true)
        case ("line-dasharray", let target as MLNLineStyleLayer) where paint == true: target.lineDashPattern = try expression(value, "numbers")
        case ("line-cap", let target as MLNLineStyleLayer) where paint == false: target.lineCap = try expression(value, "enum:butt,round,square")
        case ("line-join", let target as MLNLineStyleLayer) where paint == false: target.lineJoin = try expression(value, "enum:bevel,round,miter")
        case ("line-miter-limit", let target as MLNLineStyleLayer) where paint == false: target.lineMiterLimit = try expression(value, "positive")
        case ("line-round-limit", let target as MLNLineStyleLayer) where paint == false: target.lineRoundLimit = try expression(value, "positive")
        case ("line-sort-key", let target as MLNLineStyleLayer) where paint == false: target.lineSortKey = try expression(value, "number")
        case ("fill-color", let target as MLNFillStyleLayer) where paint == true: target.fillColor = try expression(value, "color", dataDriven: true)
        case ("fill-opacity", let target as MLNFillStyleLayer) where paint == true: target.fillOpacity = try expression(value, "unit", dataDriven: true)
        case ("fill-outline-color", let target as MLNFillStyleLayer) where paint == true: target.fillOutlineColor = try expression(value, "color", dataDriven: true)
        case ("fill-pattern", let target as MLNFillStyleLayer) where paint == true: target.fillPattern = try expression(value, "string", dataDriven: true)
        case ("fill-sort-key", let target as MLNFillStyleLayer) where paint == false: target.fillSortKey = try expression(value, "number")
        case ("icon-image", let target as MLNSymbolStyleLayer) where paint == false: target.iconImageName = try expression(value, "string", dataDriven: true)
        case ("icon-size", let target as MLNSymbolStyleLayer) where paint == false: target.iconScale = try expression(value, "positive", dataDriven: true)
        case ("icon-allow-overlap", let target as MLNSymbolStyleLayer) where paint == false: target.iconAllowsOverlap = try expression(value, "bool")
        case ("icon-ignore-placement", let target as MLNSymbolStyleLayer) where paint == false: target.iconIgnoresPlacement = try expression(value, "bool")
        case ("icon-padding", let target as MLNSymbolStyleLayer) where paint == false: target.iconPadding = try expression(value, "positive")
        case ("icon-rotate", let target as MLNSymbolStyleLayer) where paint == false: target.iconRotation = try expression(value, "number")
        case ("icon-anchor", let target as MLNSymbolStyleLayer) where paint == false: target.iconAnchor = try expression(value, "enum:center,left,right,top,bottom,top-left,top-right,bottom-left,bottom-right")
        case ("icon-color", let target as MLNSymbolStyleLayer) where paint == true: target.iconColor = try expression(value, "color")
        case ("icon-opacity", let target as MLNSymbolStyleLayer) where paint == true: target.iconOpacity = try expression(value, "unit")
        case ("icon-halo-color", let target as MLNSymbolStyleLayer) where paint == true: target.iconHaloColor = try expression(value, "color")
        case ("icon-halo-width", let target as MLNSymbolStyleLayer) where paint == true: target.iconHaloWidth = try expression(value, "positive")
        case ("icon-halo-blur", let target as MLNSymbolStyleLayer) where paint == true: target.iconHaloBlur = try expression(value, "positive")
        case ("text-field", let target as MLNSymbolStyleLayer) where paint == false: target.text = try expression(value, "string", dataDriven: true)
        case ("text-font", let target as MLNSymbolStyleLayer) where paint == false: target.textFontNames = try expression(value, "strings")
        case ("text-size", let target as MLNSymbolStyleLayer) where paint == false: target.textFontSize = try expression(value, "positive", dataDriven: true)
        case ("text-allow-overlap", let target as MLNSymbolStyleLayer) where paint == false: target.textAllowsOverlap = try expression(value, "bool")
        case ("text-ignore-placement", let target as MLNSymbolStyleLayer) where paint == false: target.textIgnoresPlacement = try expression(value, "bool")
        case ("text-color", let target as MLNSymbolStyleLayer) where paint == true: target.textColor = try expression(value, "color", dataDriven: true)
        case ("text-opacity", let target as MLNSymbolStyleLayer) where paint == true: target.textOpacity = try expression(value, "unit", dataDriven: true)
        case ("text-halo-color", let target as MLNSymbolStyleLayer) where paint == true: target.textHaloColor = try expression(value, "color", dataDriven: true)
        case ("text-halo-width", let target as MLNSymbolStyleLayer) where paint == true: target.textHaloWidth = try expression(value, "positive", dataDriven: true)
        case ("text-halo-blur", let target as MLNSymbolStyleLayer) where paint == true: target.textHaloBlur = try expression(value, "positive", dataDriven: true)
        case ("text-letter-spacing", let target as MLNSymbolStyleLayer) where paint == false: target.textLetterSpacing = try expression(value, "number")
        case ("text-line-height", let target as MLNSymbolStyleLayer) where paint == false: target.textLineHeight = try expression(value, "positive")
        case ("text-rotate", let target as MLNSymbolStyleLayer) where paint == false: target.textRotation = try expression(value, "number")
        case ("text-max-width", let target as MLNSymbolStyleLayer) where paint == false: target.maximumTextWidth = try expression(value, "positive")
        case ("symbol-placement", let target as MLNSymbolStyleLayer) where paint == false: target.symbolPlacement = try expression(value, "enum:point,line,line-center")
        case ("symbol-spacing", let target as MLNSymbolStyleLayer) where paint == false: target.symbolSpacing = try expression(value, "positive")
        case ("symbol-sort-key", let target as MLNSymbolStyleLayer) where paint == false: target.symbolSortKey = try expression(value, "number")
        case ("raster-opacity", let target as MLNRasterStyleLayer) where paint == true: target.rasterOpacity = try expression(value, "unit")
        case ("raster-brightness-min", let target as MLNRasterStyleLayer) where paint == true: target.minimumRasterBrightness = try expression(value, "unit")
        case ("raster-brightness-max", let target as MLNRasterStyleLayer) where paint == true: target.maximumRasterBrightness = try expression(value, "unit")
        case ("raster-contrast", let target as MLNRasterStyleLayer) where paint == true: target.rasterContrast = try expression(value, "signedUnit")
        case ("raster-saturation", let target as MLNRasterStyleLayer) where paint == true: target.rasterSaturation = try expression(value, "signedUnit")
        case ("raster-hue-rotate", let target as MLNRasterStyleLayer) where paint == true: target.rasterHueRotation = try expression(value, "number")
        case ("raster-fade-duration", let target as MLNRasterStyleLayer) where paint == true: target.rasterFadeDuration = try expression(value, "positive")
        case ("raster-resampling", let target as MLNRasterStyleLayer) where paint == true: target.rasterResamplingMode = try expression(value, "enum:linear,nearest")
        case ("fill-extrusion-color", let target as MLNFillExtrusionStyleLayer) where paint == true: target.fillExtrusionColor = try expression(value, "color", dataDriven: true)
        case ("fill-extrusion-opacity", let target as MLNFillExtrusionStyleLayer) where paint == true: target.fillExtrusionOpacity = try expression(value, "unit")
        case ("fill-extrusion-height", let target as MLNFillExtrusionStyleLayer) where paint == true: target.fillExtrusionHeight = try expression(value, "positive", dataDriven: true)
        case ("fill-extrusion-base", let target as MLNFillExtrusionStyleLayer) where paint == true: target.fillExtrusionBase = try expression(value, "positive", dataDriven: true)
        case ("fill-extrusion-pattern", let target as MLNFillExtrusionStyleLayer) where paint == true: target.fillExtrusionPattern = try expression(value, "string")
        case ("fill-extrusion-vertical-gradient", let target as MLNFillExtrusionStyleLayer) where paint == true: target.fillExtrusionHasVerticalGradient = try expression(value, "bool")
        case ("heatmap-color", let target as MLNHeatmapStyleLayer) where paint == true: target.heatmapColor = try expression(value, "color")
        case ("heatmap-intensity", let target as MLNHeatmapStyleLayer) where paint == true: target.heatmapIntensity = try expression(value, "positive")
        case ("heatmap-opacity", let target as MLNHeatmapStyleLayer) where paint == true: target.heatmapOpacity = try expression(value, "unit")
        case ("heatmap-radius", let target as MLNHeatmapStyleLayer) where paint == true: target.heatmapRadius = try expression(value, "positive")
        case ("heatmap-weight", let target as MLNHeatmapStyleLayer) where paint == true: target.heatmapWeight = try expression(value, "positive", dataDriven: true)
        case ("hillshade-accent-color", let target as MLNHillshadeStyleLayer) where paint == true: target.hillshadeAccentColor = try expression(value, "color")
        case ("hillshade-shadow-color", let target as MLNHillshadeStyleLayer) where paint == true: target.hillshadeShadowColor = try expression(value, "color")
        case ("hillshade-highlight-color", let target as MLNHillshadeStyleLayer) where paint == true: target.hillshadeHighlightColor = try expression(value, "color")
        case ("hillshade-exaggeration", let target as MLNHillshadeStyleLayer) where paint == true: target.hillshadeExaggeration = try expression(value, "positive")
        case ("hillshade-illumination-direction", let target as MLNHillshadeStyleLayer) where paint == true: target.hillshadeIlluminationDirection = try expression(value, "number")
        case ("hillshade-illumination-anchor", let target as MLNHillshadeStyleLayer) where paint == true: target.hillshadeIlluminationAnchor = try expression(value, "enum:map,viewport")
        default:
            throw MapCommandError("Unsupported iOS property for layer: \(name)", code: "UNSUPPORTED_ARGUMENT")
        }
    }

    static func read(_ layer: MLNStyleLayer, _ name: String, paint: Bool) throws -> Any {
        if name == "visibility", !paint { return layer.isVisible ? "visible" : "none" }
        let expression: NSExpression?
        switch (name, layer) {
        case ("background-color", let target as MLNBackgroundStyleLayer) where paint == true: expression = target.backgroundColor
        case ("background-opacity", let target as MLNBackgroundStyleLayer) where paint == true: expression = target.backgroundOpacity
        case ("background-pattern", let target as MLNBackgroundStyleLayer) where paint == true: expression = target.backgroundPattern
        case ("circle-radius", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleRadius
        case ("circle-color", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleColor
        case ("circle-opacity", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleOpacity
        case ("circle-blur", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleBlur
        case ("circle-stroke-color", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleStrokeColor
        case ("circle-stroke-width", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleStrokeWidth
        case ("circle-stroke-opacity", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleStrokeOpacity
        case ("circle-sort-key", let target as MLNCircleStyleLayer) where paint == false: expression = target.circleSortKey
        case ("circle-pitch-alignment", let target as MLNCircleStyleLayer) where paint == true: expression = target.circlePitchAlignment
        case ("circle-pitch-scale", let target as MLNCircleStyleLayer) where paint == true: expression = target.circleScaleAlignment
        case ("line-color", let target as MLNLineStyleLayer) where paint == true: expression = target.lineColor
        case ("line-opacity", let target as MLNLineStyleLayer) where paint == true: expression = target.lineOpacity
        case ("line-width", let target as MLNLineStyleLayer) where paint == true: expression = target.lineWidth
        case ("line-gap-width", let target as MLNLineStyleLayer) where paint == true: expression = target.lineGapWidth
        case ("line-blur", let target as MLNLineStyleLayer) where paint == true: expression = target.lineBlur
        case ("line-offset", let target as MLNLineStyleLayer) where paint == true: expression = target.lineOffset
        case ("line-pattern", let target as MLNLineStyleLayer) where paint == true: expression = target.linePattern
        case ("line-dasharray", let target as MLNLineStyleLayer) where paint == true: expression = target.lineDashPattern
        case ("line-cap", let target as MLNLineStyleLayer) where paint == false: expression = target.lineCap
        case ("line-join", let target as MLNLineStyleLayer) where paint == false: expression = target.lineJoin
        case ("line-miter-limit", let target as MLNLineStyleLayer) where paint == false: expression = target.lineMiterLimit
        case ("line-round-limit", let target as MLNLineStyleLayer) where paint == false: expression = target.lineRoundLimit
        case ("line-sort-key", let target as MLNLineStyleLayer) where paint == false: expression = target.lineSortKey
        case ("fill-color", let target as MLNFillStyleLayer) where paint == true: expression = target.fillColor
        case ("fill-opacity", let target as MLNFillStyleLayer) where paint == true: expression = target.fillOpacity
        case ("fill-outline-color", let target as MLNFillStyleLayer) where paint == true: expression = target.fillOutlineColor
        case ("fill-pattern", let target as MLNFillStyleLayer) where paint == true: expression = target.fillPattern
        case ("fill-sort-key", let target as MLNFillStyleLayer) where paint == false: expression = target.fillSortKey
        case ("icon-image", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconImageName
        case ("icon-size", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconScale
        case ("icon-allow-overlap", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconAllowsOverlap
        case ("icon-ignore-placement", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconIgnoresPlacement
        case ("icon-padding", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconPadding
        case ("icon-rotate", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconRotation
        case ("icon-anchor", let target as MLNSymbolStyleLayer) where paint == false: expression = target.iconAnchor
        case ("icon-color", let target as MLNSymbolStyleLayer) where paint == true: expression = target.iconColor
        case ("icon-opacity", let target as MLNSymbolStyleLayer) where paint == true: expression = target.iconOpacity
        case ("icon-halo-color", let target as MLNSymbolStyleLayer) where paint == true: expression = target.iconHaloColor
        case ("icon-halo-width", let target as MLNSymbolStyleLayer) where paint == true: expression = target.iconHaloWidth
        case ("icon-halo-blur", let target as MLNSymbolStyleLayer) where paint == true: expression = target.iconHaloBlur
        case ("text-field", let target as MLNSymbolStyleLayer) where paint == false: expression = target.text
        case ("text-font", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textFontNames
        case ("text-size", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textFontSize
        case ("text-allow-overlap", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textAllowsOverlap
        case ("text-ignore-placement", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textIgnoresPlacement
        case ("text-color", let target as MLNSymbolStyleLayer) where paint == true: expression = target.textColor
        case ("text-opacity", let target as MLNSymbolStyleLayer) where paint == true: expression = target.textOpacity
        case ("text-halo-color", let target as MLNSymbolStyleLayer) where paint == true: expression = target.textHaloColor
        case ("text-halo-width", let target as MLNSymbolStyleLayer) where paint == true: expression = target.textHaloWidth
        case ("text-halo-blur", let target as MLNSymbolStyleLayer) where paint == true: expression = target.textHaloBlur
        case ("text-letter-spacing", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textLetterSpacing
        case ("text-line-height", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textLineHeight
        case ("text-rotate", let target as MLNSymbolStyleLayer) where paint == false: expression = target.textRotation
        case ("text-max-width", let target as MLNSymbolStyleLayer) where paint == false: expression = target.maximumTextWidth
        case ("symbol-placement", let target as MLNSymbolStyleLayer) where paint == false: expression = target.symbolPlacement
        case ("symbol-spacing", let target as MLNSymbolStyleLayer) where paint == false: expression = target.symbolSpacing
        case ("symbol-sort-key", let target as MLNSymbolStyleLayer) where paint == false: expression = target.symbolSortKey
        case ("raster-opacity", let target as MLNRasterStyleLayer) where paint == true: expression = target.rasterOpacity
        case ("raster-brightness-min", let target as MLNRasterStyleLayer) where paint == true: expression = target.minimumRasterBrightness
        case ("raster-brightness-max", let target as MLNRasterStyleLayer) where paint == true: expression = target.maximumRasterBrightness
        case ("raster-contrast", let target as MLNRasterStyleLayer) where paint == true: expression = target.rasterContrast
        case ("raster-saturation", let target as MLNRasterStyleLayer) where paint == true: expression = target.rasterSaturation
        case ("raster-hue-rotate", let target as MLNRasterStyleLayer) where paint == true: expression = target.rasterHueRotation
        case ("raster-fade-duration", let target as MLNRasterStyleLayer) where paint == true: expression = target.rasterFadeDuration
        case ("raster-resampling", let target as MLNRasterStyleLayer) where paint == true: expression = target.rasterResamplingMode
        case ("fill-extrusion-color", let target as MLNFillExtrusionStyleLayer) where paint == true: expression = target.fillExtrusionColor
        case ("fill-extrusion-opacity", let target as MLNFillExtrusionStyleLayer) where paint == true: expression = target.fillExtrusionOpacity
        case ("fill-extrusion-height", let target as MLNFillExtrusionStyleLayer) where paint == true: expression = target.fillExtrusionHeight
        case ("fill-extrusion-base", let target as MLNFillExtrusionStyleLayer) where paint == true: expression = target.fillExtrusionBase
        case ("fill-extrusion-pattern", let target as MLNFillExtrusionStyleLayer) where paint == true: expression = target.fillExtrusionPattern
        case ("fill-extrusion-vertical-gradient", let target as MLNFillExtrusionStyleLayer) where paint == true: expression = target.fillExtrusionHasVerticalGradient
        case ("heatmap-color", let target as MLNHeatmapStyleLayer) where paint == true: expression = target.heatmapColor
        case ("heatmap-intensity", let target as MLNHeatmapStyleLayer) where paint == true: expression = target.heatmapIntensity
        case ("heatmap-opacity", let target as MLNHeatmapStyleLayer) where paint == true: expression = target.heatmapOpacity
        case ("heatmap-radius", let target as MLNHeatmapStyleLayer) where paint == true: expression = target.heatmapRadius
        case ("heatmap-weight", let target as MLNHeatmapStyleLayer) where paint == true: expression = target.heatmapWeight
        case ("hillshade-accent-color", let target as MLNHillshadeStyleLayer) where paint == true: expression = target.hillshadeAccentColor
        case ("hillshade-shadow-color", let target as MLNHillshadeStyleLayer) where paint == true: expression = target.hillshadeShadowColor
        case ("hillshade-highlight-color", let target as MLNHillshadeStyleLayer) where paint == true: expression = target.hillshadeHighlightColor
        case ("hillshade-exaggeration", let target as MLNHillshadeStyleLayer) where paint == true: expression = target.hillshadeExaggeration
        case ("hillshade-illumination-direction", let target as MLNHillshadeStyleLayer) where paint == true: expression = target.hillshadeIlluminationDirection
        case ("hillshade-illumination-anchor", let target as MLNHillshadeStyleLayer) where paint == true: expression = target.hillshadeIlluminationAnchor
        default: throw MapCommandError("Unsupported iOS property: " + name, code: "UNSUPPORTED_ARGUMENT")
        }
        guard let expression = expression else { return NSNull() }
        return expression.mgl_jsonExpressionObject
    }

    private static func constant(_ value: Any, _ kind: String) throws -> Any {
        switch kind {
        case "color": return try color(MapArguments.string(value, "color"))
        case "number", "positive", "unit", "signedUnit":
            let n = try MapArguments.number(value, "property")
            if kind == "positive" && n < 0 || kind == "unit" && !(0...1).contains(n)
                || kind == "signedUnit" && !(-1...1).contains(n) {
                throw MapCommandError("Property number is outside its range")
            }
            return NSNumber(value: n)
        case "bool": return NSNumber(value: try MapArguments.bool(value, "property"))
        case "string":
            guard let text = value as? String else { throw MapCommandError("Expected string") }
            return text
        case "strings":
            guard let list = value as? [String], !list.isEmpty else { throw MapCommandError("Expected string array") }
            return list
        case "numbers":
            guard let list = value as? [Any], !list.isEmpty else { throw MapCommandError("Expected numeric array") }
            let numbers = try list.map { try MapArguments.number($0, "array element") }
            guard numbers.allSatisfy({ $0 >= 0 }) else { throw MapCommandError("Expected nonnegative array elements") }
            return numbers.map { NSNumber(value: $0) }
        default:
            let name = try MapArguments.string(value, "property")
            guard kind.hasPrefix("enum:"), kind.dropFirst(5).split(separator: ",").contains(Substring(name)) else {
                throw MapCommandError("Unsupported enum value: \(name)")
            }
            return name
        }
    }

    private static func expression(_ value: Any?, _ kind: String, dataDriven: Bool = false) throws -> NSExpression? {
        // MapLibre's Objective-C expression converter can raise NSException for malformed input.
        // Only known constant types and a validated get expression are forwarded by this facade.
        // Additional Style Spec expressions are available through the borrowed native style.
        guard let value = value else { throw MapCommandError("Missing style property value") }
        if value is NSNull { return nil }
        if let array = value as? [Any], let op = array.first as? String {
            if op == "literal", array.count == 2 {
                return NSExpression(forConstantValue: try constant(array[1], kind))
            }
            if op == "get", dataDriven, array.count == 2, let field = array[1] as? String, !field.isEmpty,
               ["number","positive","unit","signedUnit","string","color","bool"].contains(kind) {
                return NSExpression(mglJSONObject: array)
            }
            if kind != "strings" { throw MapCommandError("Unsupported iOS property expression; use native Style", code: "UNSUPPORTED_ARGUMENT") }
        }
        return NSExpression(forConstantValue: try constant(value, kind))
    }

    private static func color(_ string: String) throws -> UIColor {
        let text = string.lowercased()
        let names: [String: UIColor] = ["transparent": .clear, "black": .black, "white": .white,
            "red": .red, "green": UIColor(red: 0, green: 128/255, blue: 0, alpha: 1), "blue": .blue,
            "yellow": .yellow, "gray": .gray, "grey": .gray, "cyan": .cyan, "magenta": .magenta,
            "orange": .orange, "purple": .purple]
        if let color = names[text] { return color }
        if text.hasPrefix("#") {
            var hex = String(text.dropFirst())
            if hex.count == 3 || hex.count == 4 { hex = hex.map { "\($0)\($0)" }.joined() }
            if hex.count == 6 { hex += "ff" }
            guard hex.count == 8, let value = UInt32(hex, radix: 16) else { throw MapCommandError("Invalid hex color") }
            return UIColor(red: CGFloat((value >> 24) & 255) / 255, green: CGFloat((value >> 16) & 255) / 255,
                           blue: CGFloat((value >> 8) & 255) / 255, alpha: CGFloat(value & 255) / 255)
        }
        if let begin = text.firstIndex(of: "("), text.hasSuffix(")") {
            let function = text[..<begin]
            let components = text[text.index(after: begin)..<text.index(before: text.endIndex)]
                .split(separator: ",", omittingEmptySubsequences: false)
            let values = components.compactMap { Double($0.trimmingCharacters(in: .whitespaces)) }
            guard values.count == components.count else { throw MapCommandError("Invalid color components") }
            if (function == "rgb" && values.count == 3) || (function == "rgba" && values.count == 4) {
                let alpha = values.count == 4 ? values[3] : 1
                guard values.prefix(3).allSatisfy({ (0...255).contains($0) }), (0...1).contains(alpha) else { throw MapCommandError("Invalid color range") }
                return UIColor(red: CGFloat(values[0]/255), green: CGFloat(values[1]/255), blue: CGFloat(values[2]/255), alpha: CGFloat(alpha))
            }
        }
        throw MapCommandError("Unsupported iOS color; use hex, rgb(), rgba(), or a supported name")
    }

    static func predicate(_ value: Any?) throws -> NSPredicate? {
        guard let value = value, !(value is NSNull) else { return nil }
        // Validate the expression tree before handing it to the SDK.
        guard validFilter(value, depth: 0) else {
            throw MapCommandError("Unsupported filter expression; use comparison, all/any/not and get/geometry-type", code: "UNSUPPORTED_ARGUMENT")
        }
        return NSPredicate(mglJSONObject: value)
    }

    private static func validOperand(_ value: Any) -> Bool {
        if value is String { return true }
        if let number = value as? NSNumber { return number.doubleValue.isFinite }
        guard let expressions = value as? [Any], let op = expressions.first as? String else { return false }
        if op == "get", expressions.count == 2, let key = expressions[1] as? String { return !key.isEmpty }
        return op == "geometry-type" && expressions.count == 1
    }

    private static func validFilter(_ value: Any, depth: Int) -> Bool {
        guard depth < 16, let expressions = value as? [Any], let op = expressions.first as? String,
              expressions.count <= 128 else { return false }
        switch op {
        case "==", "!=", ">", ">=", "<", "<=":
            return expressions.count == 3 && validOperand(expressions[1]) && validOperand(expressions[2])
        case "all", "any":
            return expressions.count >= 2 && expressions.dropFirst().allSatisfy { validFilter($0, depth: depth + 1) }
        case "!":
            return expressions.count == 2 && validFilter(expressions[1], depth: depth + 1)
        default: return false
        }
    }
}
