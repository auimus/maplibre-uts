<template><view></view></template>
<script lang="uts">
import { NativeMapHost } from 'uts.sdk.modules.maplibreMap'

export default {
  name: 'maplibre-map',
  emits: ['mapEvent'],
  props: {
    styleUrl: { type: String, default: 'https://demotiles.maplibre.org/style.json' },
    styleJson: { type: String, default: '' },
    longitude: { type: Number, default: 0 },
    latitude: { type: Number, default: 0 },
    zoom: { type: Number, default: 1 }
  },
  watch: {
    styleUrl(_value: string) { if (this.styleJson.length == 0) this.applyStyle() },
    styleJson(_value: string) { this.applyStyle() },
    longitude(_value: number) { this.applyCamera() },
    latitude(_value: number) { this.applyCamera() },
    zoom(_value: number) { this.applyCamera() }
  },
  expose: ['setCamera', 'setStyle', 'setStyleJSON', 'setStyleObject', 'executePortableAsync', 'execute', 'executeAsync', 'addSource', 'addLayer', 'removeSource', 'removeLayer', 'getSources', 'getLayers', 'setGeoJSON', 'setPaintProperty', 'setLayoutProperty', 'setFilter', 'jumpTo', 'easeTo', 'getCamera', 'getBounds', 'fitBounds', 'project', 'unproject', 'setGestures', 'addImage', 'removeImage', 'queryRenderedFeatures', 'querySourceFeatures', 'getCenter', 'getZoom', 'getBearing', 'getPitch', 'stop', 'resetNorth', 'getMinZoom', 'getMaxZoom', 'getMinPitch', 'getMaxPitch', 'getPadding', 'getGestures', 'isStyleLoaded', 'getStyleJSON', 'getStyleURL', 'isUserLocationEnabled', 'getUserLocation', 'getTileCacheEnabled', 'getPrefetchesTiles', 'isCompassEnabled', 'isLogoEnabled', 'isAttributionEnabled', 'listOfflineRegions', 'setCenter', 'setZoom', 'setBearing', 'setPitch', 'setMinZoom', 'setMaxZoom', 'setMinPitch', 'setMaxPitch', 'zoomIn', 'zoomOut', 'panTo', 'flyTo', 'setPadding', 'hasSource', 'hasLayer', 'hasImage', 'getSource', 'getLayer', 'getFilter', 'getOfflineRegionStatus', 'resumeOfflineRegion', 'pauseOfflineRegion', 'deleteOfflineRegion', 'setLayerZoomRange', 'getPaintProperty', 'getLayoutProperty', 'queryRenderedFeaturesInBounds', 'setFeatureState', 'getFeatureState', 'removeFeatureState', 'resetFeatureStates', 'getClusterChildren', 'getClusterExpansionZoom', 'getClusterLeaves', 'setUserLocationEnabled', 'setTileCacheEnabled', 'setPrefetchesTiles', 'setCompassEnabled', 'setLogoEnabled', 'setAttributionEnabled', 'createOfflineRegion', 'setGeoJSONURL', 'updateImageSource', 'setUserTrackingMode', 'getUserTrackingMode'],
  methods: {
    executePortableAsync(command: string, args: string): string { return this.$el?.executeDirectAsync(command,args) ?? '' },
    setGeoJSONURL(id: string, url: string): string {
      return this.$el?.executeDirectAsync('setGeoJSONURL', JSON.stringify({ id: id, url: url } as UTSJSONObject)) ?? ''
    },
    updateImageSource(id: string, url: string, coordinates: number[][] | null = null): string {
      return this.$el?.executeDirectAsync('updateImageSource', JSON.stringify({ id: id, url: url, coordinates: coordinates } as UTSJSONObject)) ?? ''
    },
    setUserTrackingMode(mode: string): string {
      return this.$el?.executeDirectAsync('setUserTrackingMode', JSON.stringify({ mode: mode } as UTSJSONObject)) ?? ''
    },
    getUserTrackingMode(): string {
      return this.$el?.executeDirectAsync('getUserTrackingMode', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getCenter(): string {
      return this.$el?.executeDirectAsync('getCenter', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getZoom(): string {
      return this.$el?.executeDirectAsync('getZoom', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getBearing(): string {
      return this.$el?.executeDirectAsync('getBearing', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getPitch(): string {
      return this.$el?.executeDirectAsync('getPitch', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    stop(): string {
      return this.$el?.executeDirectAsync('stop', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    resetNorth(): string {
      return this.$el?.executeDirectAsync('resetNorth', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getMinZoom(): string {
      return this.$el?.executeDirectAsync('getMinZoom', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getMaxZoom(): string {
      return this.$el?.executeDirectAsync('getMaxZoom', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getMinPitch(): string {
      return this.$el?.executeDirectAsync('getMinPitch', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getMaxPitch(): string {
      return this.$el?.executeDirectAsync('getMaxPitch', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getPadding(): string {
      return this.$el?.executeDirectAsync('getPadding', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getGestures(): string {
      return this.$el?.executeDirectAsync('getGestures', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    isStyleLoaded(): string {
      return this.$el?.executeDirectAsync('isStyleLoaded', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getStyleJSON(): string {
      return this.$el?.executeDirectAsync('getStyleJSON', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getStyleURL(): string {
      return this.$el?.executeDirectAsync('getStyleURL', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    isUserLocationEnabled(): string {
      return this.$el?.executeDirectAsync('isUserLocationEnabled', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getUserLocation(): string {
      return this.$el?.executeDirectAsync('getUserLocation', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getTileCacheEnabled(): string {
      return this.$el?.executeDirectAsync('getTileCacheEnabled', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getPrefetchesTiles(): string {
      return this.$el?.executeDirectAsync('getPrefetchesTiles', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    isCompassEnabled(): string {
      return this.$el?.executeDirectAsync('isCompassEnabled', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    isLogoEnabled(): string {
      return this.$el?.executeDirectAsync('isLogoEnabled', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    isAttributionEnabled(): string {
      return this.$el?.executeDirectAsync('isAttributionEnabled', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    listOfflineRegions(): string {
      return this.$el?.executeDirectAsync('listOfflineRegions', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    setCenter(center: number[]): string {
      return this.$el?.executeDirectAsync('setCenter', JSON.stringify({ center: center } as UTSJSONObject)) ?? ''
    },
    setZoom(value: number): string {
      return this.$el?.executeDirectAsync('setZoom', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    setBearing(value: number): string {
      return this.$el?.executeDirectAsync('setBearing', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    setPitch(value: number): string {
      return this.$el?.executeDirectAsync('setPitch', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    setMinZoom(value: number): string {
      return this.$el?.executeDirectAsync('setMinZoom', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    setMaxZoom(value: number): string {
      return this.$el?.executeDirectAsync('setMaxZoom', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    setMinPitch(value: number): string {
      return this.$el?.executeDirectAsync('setMinPitch', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    setMaxPitch(value: number): string {
      return this.$el?.executeDirectAsync('setMaxPitch', JSON.stringify({ value: value } as UTSJSONObject)) ?? ''
    },
    zoomIn(options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('zoomIn', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    zoomOut(options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('zoomOut', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    panTo(center: number[], options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('panTo', JSON.stringify({ center: center, options: options } as UTSJSONObject)) ?? ''
    },
    flyTo(options: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('flyTo', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    setPadding(padding: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('setPadding', JSON.stringify({ padding: padding } as UTSJSONObject)) ?? ''
    },
    hasSource(id: string): string {
      return this.$el?.executeDirectAsync('hasSource', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    hasLayer(id: string): string {
      return this.$el?.executeDirectAsync('hasLayer', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    hasImage(id: string): string {
      return this.$el?.executeDirectAsync('hasImage', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    getSource(id: string): string {
      return this.$el?.executeDirectAsync('getSource', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    getLayer(id: string): string {
      return this.$el?.executeDirectAsync('getLayer', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    getFilter(id: string): string {
      return this.$el?.executeDirectAsync('getFilter', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    getOfflineRegionStatus(id: string): string {
      return this.$el?.executeDirectAsync('getOfflineRegionStatus', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    resumeOfflineRegion(id: string): string {
      return this.$el?.executeDirectAsync('resumeOfflineRegion', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    pauseOfflineRegion(id: string): string {
      return this.$el?.executeDirectAsync('pauseOfflineRegion', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    deleteOfflineRegion(id: string): string {
      return this.$el?.executeDirectAsync('deleteOfflineRegion', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    setLayerZoomRange(id: string, minzoom: number, maxzoom: number): string {
      return this.$el?.executeDirectAsync('setLayerZoomRange', JSON.stringify({ id: id, minzoom: minzoom, maxzoom: maxzoom } as UTSJSONObject)) ?? ''
    },
    getPaintProperty(id: string, name: string): string {
      return this.$el?.executeDirectAsync('getPaintProperty', JSON.stringify({ id: id, name: name } as UTSJSONObject)) ?? ''
    },
    getLayoutProperty(id: string, name: string): string {
      return this.$el?.executeDirectAsync('getLayoutProperty', JSON.stringify({ id: id, name: name } as UTSJSONObject)) ?? ''
    },
    queryRenderedFeaturesInBounds(bounds: number[][], options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('queryRenderedFeaturesInBounds', JSON.stringify({ bounds: bounds, options: options } as UTSJSONObject)) ?? ''
    },
    setFeatureState(target: UTSJSONObject, state: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('setFeatureState', JSON.stringify({ target: target, state: state } as UTSJSONObject)) ?? ''
    },
    getFeatureState(target: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('getFeatureState', JSON.stringify({ target: target } as UTSJSONObject)) ?? ''
    },
    removeFeatureState(target: UTSJSONObject, key: string | null = null): string {
      return this.$el?.executeDirectAsync('removeFeatureState', JSON.stringify({ target: target, key: key } as UTSJSONObject)) ?? ''
    },
    resetFeatureStates(id: string, sourceLayer: string | null = null): string {
      return this.$el?.executeDirectAsync('resetFeatureStates', JSON.stringify({ id: id, sourceLayer: sourceLayer } as UTSJSONObject)) ?? ''
    },
    getClusterChildren(id: string, clusterId: number): string {
      return this.$el?.executeDirectAsync('getClusterChildren', JSON.stringify({ id: id, clusterId: clusterId } as UTSJSONObject)) ?? ''
    },
    getClusterExpansionZoom(id: string, clusterId: number): string {
      return this.$el?.executeDirectAsync('getClusterExpansionZoom', JSON.stringify({ id: id, clusterId: clusterId } as UTSJSONObject)) ?? ''
    },
    getClusterLeaves(id: string, clusterId: number, limit: number = 100, offset: number = 0): string {
      return this.$el?.executeDirectAsync('getClusterLeaves', JSON.stringify({ id: id, clusterId: clusterId, limit: limit, offset: offset } as UTSJSONObject)) ?? ''
    },
    setUserLocationEnabled(enabled: boolean): string {
      return this.$el?.executeDirectAsync('setUserLocationEnabled', JSON.stringify({ enabled: enabled } as UTSJSONObject)) ?? ''
    },
    setTileCacheEnabled(enabled: boolean): string {
      return this.$el?.executeDirectAsync('setTileCacheEnabled', JSON.stringify({ enabled: enabled } as UTSJSONObject)) ?? ''
    },
    setPrefetchesTiles(enabled: boolean): string {
      return this.$el?.executeDirectAsync('setPrefetchesTiles', JSON.stringify({ enabled: enabled } as UTSJSONObject)) ?? ''
    },
    setCompassEnabled(enabled: boolean): string {
      return this.$el?.executeDirectAsync('setCompassEnabled', JSON.stringify({ enabled: enabled } as UTSJSONObject)) ?? ''
    },
    setLogoEnabled(enabled: boolean): string {
      return this.$el?.executeDirectAsync('setLogoEnabled', JSON.stringify({ enabled: enabled } as UTSJSONObject)) ?? ''
    },
    setAttributionEnabled(enabled: boolean): string {
      return this.$el?.executeDirectAsync('setAttributionEnabled', JSON.stringify({ enabled: enabled } as UTSJSONObject)) ?? ''
    },
    createOfflineRegion(options: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('createOfflineRegion', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    addSource(id: string, source: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('addSource', JSON.stringify({ id: id, source: source } as UTSJSONObject)) ?? ''
    },
    addLayer(layer: UTSJSONObject, beforeId: string | null = null): string {
      return this.$el?.executeDirectAsync('addLayer', JSON.stringify({ layer: layer, beforeId: beforeId } as UTSJSONObject)) ?? ''
    },
    removeSource(id: string): string {
      return this.$el?.executeDirectAsync('removeSource', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    removeLayer(id: string): string {
      return this.$el?.executeDirectAsync('removeLayer', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    getSources(): string {
      return this.$el?.executeDirectAsync('getSources', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getLayers(): string {
      return this.$el?.executeDirectAsync('getLayers', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    setGeoJSON(id: string, data: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('setGeoJSON', JSON.stringify({ id: id, data: data } as UTSJSONObject)) ?? ''
    },
    setPaintProperty(id: string, name: string, value: any): string {
      return this.$el?.executeDirectAsync('setPaintProperty', JSON.stringify({ id: id, name: name, value: value } as UTSJSONObject)) ?? ''
    },
    setLayoutProperty(id: string, name: string, value: any): string {
      return this.$el?.executeDirectAsync('setLayoutProperty', JSON.stringify({ id: id, name: name, value: value } as UTSJSONObject)) ?? ''
    },
    setFilter(id: string, filter: any[]): string {
      return this.$el?.executeDirectAsync('setFilter', JSON.stringify({ id: id, filter: filter } as UTSJSONObject)) ?? ''
    },
    jumpTo(options: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('jumpTo', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    easeTo(options: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('easeTo', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    getCamera(): string {
      return this.$el?.executeDirectAsync('getCamera', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    getBounds(): string {
      return this.$el?.executeDirectAsync('getBounds', JSON.stringify({  } as UTSJSONObject)) ?? ''
    },
    fitBounds(bounds: number[][], options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('fitBounds', JSON.stringify({ bounds: bounds, options: options } as UTSJSONObject)) ?? ''
    },
    project(lngLat: number[]): string {
      return this.$el?.executeDirectAsync('project', JSON.stringify({ lngLat: lngLat } as UTSJSONObject)) ?? ''
    },
    unproject(point: number[]): string {
      return this.$el?.executeDirectAsync('unproject', JSON.stringify({ point: point } as UTSJSONObject)) ?? ''
    },
    setGestures(options: UTSJSONObject): string {
      return this.$el?.executeDirectAsync('setGestures', JSON.stringify({ options: options } as UTSJSONObject)) ?? ''
    },
    addImage(id: string, base64: string, options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('addImage', JSON.stringify({ id: id, base64: base64, options: options } as UTSJSONObject)) ?? ''
    },
    removeImage(id: string): string {
      return this.$el?.executeDirectAsync('removeImage', JSON.stringify({ id: id } as UTSJSONObject)) ?? ''
    },
    queryRenderedFeatures(point: number[], options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('queryRenderedFeatures', JSON.stringify({ point: point, options: options } as UTSJSONObject)) ?? ''
    },
    querySourceFeatures(id: string, options: UTSJSONObject | null = null): string {
      return this.$el?.executeDirectAsync('querySourceFeatures', JSON.stringify({ id: id, options: options } as UTSJSONObject)) ?? ''
    },
    applyStyle() { if (this.styleJson.length > 0) this.setStyleJSON(this.styleJson); else this.setStyle(this.styleUrl) },
    applyCamera() { this.setCamera(this.longitude, this.latitude, this.zoom) },
    setCamera(lng: number, lat: number, zoom: number) {
      this.$el?.setMapCamera(lng.toDouble(), lat.toDouble(), zoom.toDouble())
    },
    execute(command: string, args: string): string {
      return this.$el?.execute(command, args) ?? '{"ok":false,"code":"MAP_NOT_READY","message":"Wait for mapready"}'
    },
    executeAsync(command: string, args: string, requestId: string) { this.$el?.executeAsync(command, args, requestId) },
    setStyle(url: string) { this.$el?.setMapStyle(url) },
    setStyleObject(style: UTSJSONObject) { this.$el?.setMapStyleJSON(JSON.stringify(style)) },
    setStyleJSON(json: string) { this.$el?.setMapStyleJSON(json) }
  },
  NVLoad(): NativeMapHost {
    return new NativeMapHost($androidContext!)
  },
  NVLoaded() {
    this.$el?.setEventListener((type: string, json: string) => {
      const detail = new Map<string, any>()
      detail.set("type", type)
      detail.set("json", json)
      this.$emit("mapEvent", detail)
    })
    this.applyStyle()
    this.applyCamera()
  },
  NVBeforeUnload() { this.$el?.dispose() }
}
</script>
