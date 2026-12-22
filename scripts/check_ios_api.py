#!/usr/bin/env python3
"""Verify direct API parity and optionally check against pinned MapLibre iOS SDK headers.
This is a static contract check, not an Xcode build or runtime test.
"""
import argparse
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SDK = ROOT / "uni_modules/maplibre-map/utssdk"
METHODS = (
    "addSource", "addLayer", "removeSource", "removeLayer", "getSources", "getLayers",
    "setGeoJSON", "setPaintProperty", "setLayoutProperty", "setFilter", "jumpTo", "easeTo",
    "getCamera", "getBounds", "fitBounds", "project", "unproject", "setGestures",
    "addImage", "removeImage", "queryRenderedFeatures", "querySourceFeatures",
    'setGeoJSONURL', 'updateImageSource', 'setUserTrackingMode', 'getUserTrackingMode',
    'getCenter', 'getZoom', 'getBearing', 'getPitch', 'stop', 'resetNorth', 'getMinZoom', 'getMaxZoom', 'getMinPitch', 'getMaxPitch', 'getPadding', 'getGestures', 'isStyleLoaded', 'getStyleJSON', 'getStyleURL', 'isUserLocationEnabled', 'getUserLocation', 'getTileCacheEnabled', 'getPrefetchesTiles', 'isCompassEnabled', 'isLogoEnabled', 'isAttributionEnabled', 'listOfflineRegions', 'setCenter', 'setZoom', 'setBearing', 'setPitch', 'setMinZoom', 'setMaxZoom', 'setMinPitch', 'setMaxPitch', 'zoomIn', 'zoomOut', 'panTo', 'flyTo', 'setPadding', 'hasSource', 'hasLayer', 'hasImage', 'getSource', 'getLayer', 'getFilter', 'getOfflineRegionStatus', 'resumeOfflineRegion', 'pauseOfflineRegion', 'deleteOfflineRegion', 'setLayerZoomRange', 'getPaintProperty', 'getLayoutProperty', 'queryRenderedFeaturesInBounds', 'setFeatureState', 'getFeatureState', 'removeFeatureState', 'resetFeatureStates', 'getClusterChildren', 'getClusterExpansionZoom', 'getClusterLeaves', 'setUserLocationEnabled', 'setTileCacheEnabled', 'setPrefetchesTiles', 'setCompassEnabled', 'setLogoEnabled', 'setAttributionEnabled', 'createOfflineRegion',
)


def signatures(text, return_type):
    return {
        name: re.search(rf"\b{name}\(([^\n]*)\):\s*{return_type}\s*\{{", text).group(1)
        for name in METHODS
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sdk-zip", type=Path, help="Official MapLibre.dynamic.xcframework.zip from ios-v6.31.0")
    parser.add_argument("--swift-syntax", action="store_true", help="Requires tree-sitter and tree-sitter-swift")
    args = parser.parse_args()
    android, ios = SDK / "app-android", SDK / "app-ios"
    assert signatures((android / "index.uts").read_text(), "UTSJSONObject") == signatures((ios / "index.uts").read_text(), "UTSJSONObject")
    assert signatures((android / "index.vue").read_text(), "string") == signatures((ios / "index.vue").read_text(), "string")
    command_source = "\n".join(p.read_text() for p in ios.glob("NativeMap*.swift"))
    android_command_source = "\n".join(p.read_text() for p in android.glob("NativeMap*.kt"))
    for name in METHODS:
        assert f'"{name}"' in command_source, f"missing iOS native method: {name}"
        assert f'"{name}"' in android_command_source, f"missing Android native method: {name}"
        assert f"'{name}'" in (ios / "index.vue").read_text(), f"missing exposed nvue API: {name}"
        assert f"function {name}(" in (ROOT / "uni_modules/maplibre-map/components/maplibre-map-x/maplibre-map-x.uvue").read_text()
    for platform in (android, ios):
        assert "setStyleObject(style: UTSJSONObject)" in (platform / "index.uts").read_text()
        assert "setStyleObject(style: UTSJSONObject)" in (platform / "index.vue").read_text()
    print(f"PASS: {len(METHODS)} Android/iOS direct signatures, nvue signatures and dispatch entries")
    for platform in (android, ios):
        json.loads((platform / "config.json").read_text())
    props = (ios / "NativeMapStyleProperties.swift").read_text()
    mappings = re.findall(r"let target as (MLN\w+StyleLayer)\).*?target\.(\w+) =", props)
    assert len(mappings) == len(set(mappings)), "Duplicate iOS property mapping"
    if args.sdk_zip:
        with zipfile.ZipFile(args.sdk_zip) as archive:
            headers = {
                name.rsplit("/", 1)[-1]: archive.read(name).decode()
                for name in archive.namelist()
                if "/ios-arm64/" in name and "/Headers/" in name and name.endswith(".h")
            }
            assert headers, "No device headers in SDK archive"
            for cls, prop in mappings:
                assert re.search(r"@property[^;]*\b" + prop + r"\b[^;]*;", headers[cls + ".h"]), (cls, prop)
            selectors = {
                "MLNStyle.h": ["addSource:", "removeSource:", "sourceWithIdentifier:", "addLayer:", "removeLayer:", "layerWithIdentifier:", "insertLayer:", "setImage:", "imageForName:", "removeImageForName:"],
                "MLNRasterTileSource.h": ["initWithIdentifier:", "MLNTileSourceOptionTileSize"],
                "MLNFeature.h": ["geoJSONDictionary"],
                "NSPredicate+MLNAdditions.h": ["predicateWithMLNJSONObject:"],
                "NSExpression+MLNAdditions.h": ["expressionWithMLNJSONObject:", "mgl_jsonExpressionObject"],
                "MLNOfflineStorage.h": ["addPackForRegion:", "removePack:", "packs", "MLNOfflinePackProgressChangedNotification", "MLNOfflinePackErrorNotification"],
                "MLNOfflinePack.h": ["resume", "suspend", "requestProgress", "progress", "state", "regionId"],
                "MLNTilePyramidOfflineRegion.h": ["initWithStyleURL:", "fromZoomLevel:", "toZoomLevel:"],
                "MLNMapView.h": ["flyToCamera:", "setCamera:", "setVisibleCoordinateBounds:", "visibleFeaturesAtPoint:", "visibleFeaturesInRect:", "convertCoordinate:", "convertPoint:", "visibleCoordinateBounds", "zoomLevel", "minimumZoomLevel", "maximumZoomLevel", "minimumPitch", "maximumPitch", "userTrackingMode", "showsUserLocation", "shouldRequestAuthorizationToUseLocationServices", "tileCacheEnabled", "prefetchesTiles", "showsCompassView", "showsLogoView", "showsAttributionButton"],
                "MLNShapeSource.h": ["featuresMatchingPredicate:", "initWithIdentifier:", "MLNShapeSourceOptionLineDistanceMetrics", "MLNShapeSourceOptionClusterMinPoints", "setFeatureStateForFeatureID:", "removeFeatureStateForFeatureID:", "resetFeatureStates", "leavesOfCluster:", "childrenOfCluster:", "zoomLevelForExpandingCluster:"],
                "MLNVectorTileSource.h": ["featuresInSourceLayersWithIdentifiers:", "initWithIdentifier:", "setFeatureStateForSourceLayerID:", "removeFeatureStateForSourceLayerID:", "resetFeatureStatesForSourceLayerID:"],
                "MLNImageSource.h": ["initWithIdentifier:", "coordinateQuad:", "coordinates"],
                "MLNRasterDEMSource.h": ["MLNTileSourceOptionDEMEncoding"],
                "MLNGeometry.h": ["MLNAltitudeForZoomLevel", "MLNCoordinateBoundsMake", "MLNCoordinateQuadMake"],
            }
            for header, declarations in selectors.items():
                for declaration in declarations:
                    assert declaration in headers[header], (header, declaration)
            print(f"PASS: {len(mappings)} property mappings and {sum(map(len, selectors.values()))} native declarations in actual SDK headers")
    if args.swift_syntax:
        from tree_sitter import Language, Parser
        import tree_sitter_swift
        swift = Parser(Language(tree_sitter_swift.language()))
        for source in ios.glob("*.swift"):
            tree = swift.parse(source.read_bytes())
            assert not tree.root_node.has_error, f"Swift parse error: {source.name}"
            print(f"PASS: Swift syntax {source.name}")


if __name__ == "__main__":
    main()
