package uts.sdk.modules.maplibreMap

import org.json.JSONArray
import org.json.JSONObject
import org.maplibre.android.style.layers.*
import org.maplibre.android.style.expressions.Expression

internal object NativeMapPropertyReads {
    fun read(layer: Layer, name: String, paint: Boolean): Any {
        val property: PropertyValue<*>? = when(name) {
            "visibility" -> if(!paint) layer.visibility else null
            "background-color" -> if (layer is BackgroundLayer && paint == true) layer.getBackgroundColor() else null
            "background-opacity" -> if (layer is BackgroundLayer && paint == true) layer.getBackgroundOpacity() else null
            "background-pattern" -> if (layer is BackgroundLayer && paint == true) layer.getBackgroundPattern() else null
            "circle-radius" -> if (layer is CircleLayer && paint == true) layer.getCircleRadius() else null
            "circle-color" -> if (layer is CircleLayer && paint == true) layer.getCircleColor() else null
            "circle-opacity" -> if (layer is CircleLayer && paint == true) layer.getCircleOpacity() else null
            "circle-blur" -> if (layer is CircleLayer && paint == true) layer.getCircleBlur() else null
            "circle-stroke-color" -> if (layer is CircleLayer && paint == true) layer.getCircleStrokeColor() else null
            "circle-stroke-width" -> if (layer is CircleLayer && paint == true) layer.getCircleStrokeWidth() else null
            "circle-stroke-opacity" -> if (layer is CircleLayer && paint == true) layer.getCircleStrokeOpacity() else null
            "circle-sort-key" -> if (layer is CircleLayer && paint == false) layer.getCircleSortKey() else null
            "circle-pitch-alignment" -> if (layer is CircleLayer && paint == true) layer.getCirclePitchAlignment() else null
            "circle-pitch-scale" -> if (layer is CircleLayer && paint == true) layer.getCirclePitchScale() else null
            "line-color" -> if (layer is LineLayer && paint == true) layer.getLineColor() else null
            "line-opacity" -> if (layer is LineLayer && paint == true) layer.getLineOpacity() else null
            "line-width" -> if (layer is LineLayer && paint == true) layer.getLineWidth() else null
            "line-gap-width" -> if (layer is LineLayer && paint == true) layer.getLineGapWidth() else null
            "line-blur" -> if (layer is LineLayer && paint == true) layer.getLineBlur() else null
            "line-offset" -> if (layer is LineLayer && paint == true) layer.getLineOffset() else null
            "line-pattern" -> if (layer is LineLayer && paint == true) layer.getLinePattern() else null
            "line-dasharray" -> if (layer is LineLayer && paint == true) layer.getLineDasharray() else null
            "line-cap" -> if (layer is LineLayer && paint == false) layer.getLineCap() else null
            "line-join" -> if (layer is LineLayer && paint == false) layer.getLineJoin() else null
            "line-miter-limit" -> if (layer is LineLayer && paint == false) layer.getLineMiterLimit() else null
            "line-round-limit" -> if (layer is LineLayer && paint == false) layer.getLineRoundLimit() else null
            "line-sort-key" -> if (layer is LineLayer && paint == false) layer.getLineSortKey() else null
            "fill-color" -> if (layer is FillLayer && paint == true) layer.getFillColor() else null
            "fill-opacity" -> if (layer is FillLayer && paint == true) layer.getFillOpacity() else null
            "fill-outline-color" -> if (layer is FillLayer && paint == true) layer.getFillOutlineColor() else null
            "fill-pattern" -> if (layer is FillLayer && paint == true) layer.getFillPattern() else null
            "fill-sort-key" -> if (layer is FillLayer && paint == false) layer.getFillSortKey() else null
            "icon-image" -> if (layer is SymbolLayer && paint == false) layer.getIconImage() else null
            "icon-size" -> if (layer is SymbolLayer && paint == false) layer.getIconSize() else null
            "icon-allow-overlap" -> if (layer is SymbolLayer && paint == false) layer.getIconAllowOverlap() else null
            "icon-ignore-placement" -> if (layer is SymbolLayer && paint == false) layer.getIconIgnorePlacement() else null
            "icon-padding" -> if (layer is SymbolLayer && paint == false) layer.getIconPadding() else null
            "icon-rotate" -> if (layer is SymbolLayer && paint == false) layer.getIconRotate() else null
            "icon-anchor" -> if (layer is SymbolLayer && paint == false) layer.getIconAnchor() else null
            "icon-color" -> if (layer is SymbolLayer && paint == true) layer.getIconColor() else null
            "icon-opacity" -> if (layer is SymbolLayer && paint == true) layer.getIconOpacity() else null
            "icon-halo-color" -> if (layer is SymbolLayer && paint == true) layer.getIconHaloColor() else null
            "icon-halo-width" -> if (layer is SymbolLayer && paint == true) layer.getIconHaloWidth() else null
            "icon-halo-blur" -> if (layer is SymbolLayer && paint == true) layer.getIconHaloBlur() else null
            "text-field" -> if (layer is SymbolLayer && paint == false) layer.getTextField() else null
            "text-font" -> if (layer is SymbolLayer && paint == false) layer.getTextFont() else null
            "text-size" -> if (layer is SymbolLayer && paint == false) layer.getTextSize() else null
            "text-allow-overlap" -> if (layer is SymbolLayer && paint == false) layer.getTextAllowOverlap() else null
            "text-ignore-placement" -> if (layer is SymbolLayer && paint == false) layer.getTextIgnorePlacement() else null
            "text-color" -> if (layer is SymbolLayer && paint == true) layer.getTextColor() else null
            "text-opacity" -> if (layer is SymbolLayer && paint == true) layer.getTextOpacity() else null
            "text-halo-color" -> if (layer is SymbolLayer && paint == true) layer.getTextHaloColor() else null
            "text-halo-width" -> if (layer is SymbolLayer && paint == true) layer.getTextHaloWidth() else null
            "text-halo-blur" -> if (layer is SymbolLayer && paint == true) layer.getTextHaloBlur() else null
            "text-letter-spacing" -> if (layer is SymbolLayer && paint == false) layer.getTextLetterSpacing() else null
            "text-line-height" -> if (layer is SymbolLayer && paint == false) layer.getTextLineHeight() else null
            "text-rotate" -> if (layer is SymbolLayer && paint == false) layer.getTextRotate() else null
            "text-max-width" -> if (layer is SymbolLayer && paint == false) layer.getTextMaxWidth() else null
            "symbol-placement" -> if (layer is SymbolLayer && paint == false) layer.getSymbolPlacement() else null
            "symbol-spacing" -> if (layer is SymbolLayer && paint == false) layer.getSymbolSpacing() else null
            "symbol-sort-key" -> if (layer is SymbolLayer && paint == false) layer.getSymbolSortKey() else null
            "raster-opacity" -> if (layer is RasterLayer && paint == true) layer.getRasterOpacity() else null
            "raster-brightness-min" -> if (layer is RasterLayer && paint == true) layer.getRasterBrightnessMin() else null
            "raster-brightness-max" -> if (layer is RasterLayer && paint == true) layer.getRasterBrightnessMax() else null
            "raster-contrast" -> if (layer is RasterLayer && paint == true) layer.getRasterContrast() else null
            "raster-saturation" -> if (layer is RasterLayer && paint == true) layer.getRasterSaturation() else null
            "raster-hue-rotate" -> if (layer is RasterLayer && paint == true) layer.getRasterHueRotate() else null
            "raster-fade-duration" -> if (layer is RasterLayer && paint == true) layer.getRasterFadeDuration() else null
            "raster-resampling" -> if (layer is RasterLayer && paint == true) layer.getRasterResampling() else null
            "fill-extrusion-color" -> if (layer is FillExtrusionLayer && paint == true) layer.getFillExtrusionColor() else null
            "fill-extrusion-opacity" -> if (layer is FillExtrusionLayer && paint == true) layer.getFillExtrusionOpacity() else null
            "fill-extrusion-height" -> if (layer is FillExtrusionLayer && paint == true) layer.getFillExtrusionHeight() else null
            "fill-extrusion-base" -> if (layer is FillExtrusionLayer && paint == true) layer.getFillExtrusionBase() else null
            "fill-extrusion-pattern" -> if (layer is FillExtrusionLayer && paint == true) layer.getFillExtrusionPattern() else null
            "fill-extrusion-vertical-gradient" -> if (layer is FillExtrusionLayer && paint == true) layer.getFillExtrusionVerticalGradient() else null
            "heatmap-color" -> if (layer is HeatmapLayer && paint == true) layer.getHeatmapColor() else null
            "heatmap-intensity" -> if (layer is HeatmapLayer && paint == true) layer.getHeatmapIntensity() else null
            "heatmap-opacity" -> if (layer is HeatmapLayer && paint == true) layer.getHeatmapOpacity() else null
            "heatmap-radius" -> if (layer is HeatmapLayer && paint == true) layer.getHeatmapRadius() else null
            "heatmap-weight" -> if (layer is HeatmapLayer && paint == true) layer.getHeatmapWeight() else null
            "hillshade-accent-color" -> if (layer is HillshadeLayer && paint) layer.getHillshadeAccentColor() else null
            "hillshade-shadow-color" -> if (layer is HillshadeLayer && paint) layer.getHillshadeShadowColor() else null
            "hillshade-highlight-color" -> if (layer is HillshadeLayer && paint) layer.getHillshadeHighlightColor() else null
            "hillshade-exaggeration" -> if (layer is HillshadeLayer && paint) layer.getHillshadeExaggeration() else null
            "hillshade-illumination-direction" -> if (layer is HillshadeLayer && paint) layer.getHillshadeIlluminationDirection() else null
            "hillshade-illumination-anchor" -> if (layer is HillshadeLayer && paint) layer.getHillshadeIlluminationAnchor() else null
            else -> null
        }
        property ?: throw NativeMapAdvanced.Failure("UNSUPPORTED_ARGUMENT","Unsupported property: $name")
        if(property.isExpression) return property.expression?.let { JSONArray(it.toString()) } ?: JSONObject.NULL
        if(property.isNull) return JSONObject.NULL
        val value=property.value ?: return JSONObject.NULL
        return when(value) {
            is Number,is String,is Boolean -> value
            is Array<*> -> JSONArray(value.toList())
            is FloatArray -> JSONArray(value.toList())
            is DoubleArray -> JSONArray(value.toList())
            else -> throw NativeMapAdvanced.Failure("UNSUPPORTED_ARGUMENT","Property requires native SDK access")
        }
    }

    fun filter(layer: Layer): Any {
        val value: Expression? = when(layer) {
            is CircleLayer->layer.filter
            is FillLayer->layer.filter
            is LineLayer->layer.filter
            is SymbolLayer->layer.filter
            is HeatmapLayer->layer.filter
            is FillExtrusionLayer->layer.filter
            else->throw NativeMapAdvanced.Failure("UNSUPPORTED_ARGUMENT","Layer has no filter")
        }
        return value?.let { JSONArray(it.toString()) } ?: JSONObject.NULL
    }

    fun describe(layer: Layer): JSONObject {
        val (type, source, sourceLayer)=when(layer) {
            is CircleLayer->Triple("circle",layer.sourceId,layer.sourceLayer)
            is FillLayer->Triple("fill",layer.sourceId,layer.sourceLayer)
            is LineLayer->Triple("line",layer.sourceId,layer.sourceLayer)
            is SymbolLayer->Triple("symbol",layer.sourceId,layer.sourceLayer)
            is HeatmapLayer->Triple("heatmap",layer.sourceId,layer.sourceLayer)
            is FillExtrusionLayer->Triple("fill-extrusion",layer.sourceId,layer.sourceLayer)
            is HillshadeLayer->Triple("hillshade",layer.sourceId,null)
            is RasterLayer->Triple("raster",layer.sourceId,null)
            is BackgroundLayer->Triple("background",null,null)
            else->Triple("native",null,null)
        }
        return JSONObject().put("id",layer.id).put("type",type).put("source",source ?: JSONObject.NULL)
            .put("source-layer",sourceLayer ?: JSONObject.NULL).put("minzoom",layer.minZoom).put("maxzoom",layer.maxZoom)
            .put("visibility",layer.visibility.value ?: JSONObject.NULL)
    }
}
