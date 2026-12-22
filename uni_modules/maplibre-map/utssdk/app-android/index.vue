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
  expose: ['setCamera', 'setStyle', 'setStyleJSON', 'execute', 'executeAsync', 'addSource', 'addLayer', 'removeSource', 'removeLayer', 'getSources', 'getLayers', 'setGeoJSON', 'setPaintProperty', 'setLayoutProperty', 'setFilter', 'jumpTo', 'easeTo', 'getCamera', 'getBounds', 'fitBounds', 'project', 'unproject', 'setGestures', 'addImage', 'removeImage', 'queryRenderedFeatures', 'querySourceFeatures'],
  methods: {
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
