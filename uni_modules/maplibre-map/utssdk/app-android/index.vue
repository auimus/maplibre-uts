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
  expose: ['setCamera', 'setStyle', 'setStyleJSON', 'execute', 'executeAsync'],
  methods: {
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
