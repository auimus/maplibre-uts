<template><web-view :src="mapUrl" @message="onMapMessage"></web-view></template>
<script>
// Change this to your HTTPS business domain after deploying web-map/dist.
const MAP_PAGE = 'https://example.com/map/'
export default {
  data() {
    return { mapUrl: MAP_PAGE + '?lng=114.1&lat=22.5&zoom=9&mp=1' }
  },
  methods: {
    onMapMessage(event) {
      // WeChat delivers postMessage on specified lifecycle events, not as a live RPC channel.
      const batch = event.detail && event.detail.data
      if (!Array.isArray(batch)) return
      for (const item of batch) {
        if (item && ['mapready','styleload','click','error'].includes(item.type)) {
          console.log('MapLibre web-view event', item.type, item.json)
        }
      }
    }
  }
}
</script>
