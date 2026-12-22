<template><view></view></template>
<script lang="uts">
import { NativeMap } from 'uts.sdk.modules.maplibreMap'

export default {
  name: 'maplibre-map',
  props: {
    styleUrl: { type: String, default: 'https://demotiles.maplibre.org/style.json' },
    longitude: { type: Number, default: 0 },
    latitude: { type: Number, default: 0 },
    zoom: { type: Number, default: 1 }
  },
  watch: {
    styleUrl(value: string) { this.$el?.setMapStyle(value) },
    longitude(_value: number) { this.applyCamera() },
    latitude(_value: number) { this.applyCamera() },
    zoom(_value: number) { this.applyCamera() }
  },
  expose: ['setCamera', 'setStyle'],
  methods: {
    applyCamera() { this.setCamera(this.longitude, this.latitude, this.zoom) },
    setCamera(lng: number, lat: number, zoom: number) {
      this.$el?.setMapCamera(lng.toDouble(), lat.toDouble(), zoom.toDouble())
    },
    setStyle(url: string) { this.$el?.setMapStyle(url) }
  },
  NVLoad(): NativeMap {
    return new NativeMap($androidContext!)
  },
  NVLoaded() {
    this.setStyle(this.styleUrl)
    this.applyCamera()
  },
  NVBeforeUnload() { this.$el?.dispose() }
}
</script>
