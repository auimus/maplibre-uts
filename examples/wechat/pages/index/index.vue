<template><web-view :src="mapUrl"></web-view></template>
<script>
export default {
  data() { return { mapUrl: 'https://example.com/map/?lng=114.1&lat=22.5&zoom=9' } }
}
</script>
