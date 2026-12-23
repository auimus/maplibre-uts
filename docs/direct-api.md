# Android / iOS 直接调用 API

**推荐新项目使用 [统一 JS/Native 异步 API](portable-api.md)。** getMap() 默认返回 Promise 型 PortableMapApi，自动选择渲染器；本页同步 NativeMapAdapter 示例保留兼容，改为 getNativeAdapter() 获取。

基础接口 22 个；[高级 API](advanced-api.md) 补齐 68 个，共 90 个具名方法。

## uni-app x（uvue / UTS）

Android 与 iOS 公开 API 采用 MapLibre GL JS 风格的方法名和位置参数。对象、数组直接传 UTS 对象，字符串、数字、布尔值直接传对应类型。插件内部完成序列化，调用者不需要 `execute` 或 `JSON.stringify`。

通过 `<maplibre-map-x ref="map">` 使用组件，在收到 `styleload` 后：

```uts
import { NativeMapAdapter } from '@/uni_modules/maplibre-map'

// this 指页面实例
const component = this.$refs['map'] as ComponentPublicInstance
const map = component.$callMethod('getNativeAdapter') as NativeMapAdapter | null
if (map == null) return

const data = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    properties: { name: 'A' },
    geometry: { type: 'Point', coordinates: [114.1, 22.5] }
  }]
} as UTSJSONObject

const result = map.addSource('points', { type: 'geojson', data: data } as UTSJSONObject)
if (result.getBoolean('ok') != true) {
  console.log(result.getString('message'))
  return
}

map.addLayer({
  id: 'point-layer', type: 'circle', source: 'points',
  paint: { 'circle-radius': 8, 'circle-color': '#d35439' } as UTSJSONObject
} as UTSJSONObject)
map.setPaintProperty('point-layer', 'circle-color', '#2563eb')
map.jumpTo({ center: [114.1, 22.5], zoom: 10 } as UTSJSONObject)
map.removeLayer('point-layer')
map.removeSource('points')
```

使用 `native-view` 时直接创建 `NativeMapAdapter`，可以省略获取组件实例的步骤。组件本身也暴露下表同名方法，支持 `component.$callMethod('removeSource', 'points')`；推荐拿到 adapter 后直接调用，享受参数类型检查。

同步返回 UTSJSONObject，成功为 `{ok: true, data: ...}`，失败为 `{ok: false, code: ..., message: ...}`。参数校验失败或可捕获的原生错误以结构化结果返回，不保证与 Web Map 的链式返回值一致。iOS 尚未经过 Xcode/HBuilderX 实机验收。调用需在 UI 线程、组件未销毁期间进行。

## 传统 uni-app（nvue / JavaScript）

同名方法直接调用组件 ref。由于 nvue 原生桥跨线程，不能承诺 GL JS 同步返回值；每次返回字符串 requestId，最终回执通过 `mapEvent` 的 `commandresult` 发出：

```js
const map = this.$refs.map
const id = map.addSource('points', {
  type: 'geojson',
  data: {type: 'FeatureCollection', features: []}
})
map.addLayer({id:'point-layer', type:'circle', source:'points',
  paint:{'circle-radius':8, 'circle-color':'#d35439'}})
map.setPaintProperty('point-layer', 'circle-color', '#2563eb')

// @mapEvent="onMapEvent"；需要查询返回值时以 requestId 关联
onMapEvent(event) {
  const detail = event.detail || event
  if (detail.type === 'commandresult') {
    const {requestId, response} = JSON.parse(detail.json)
    console.log(requestId, response)
  }
}
```

原生命令按 UI 队列顺序执行；使用数据源/图层前仍需等待 styleload。如需确保上一操作成功，再在它的成功回执后执行下一操作。传统 nvue 的真实 Native 基座运行尚未验证。

## 方法列表

| 方法 | 参数 | data |
|---|---|---|
| addSource | id: string, source: object（Style Spec） | true |
| addLayer | layer: object（Style Spec）, beforeId?: string | true |
| removeSource | id: string | true |
| removeLayer | id: string | true |
| getSources | 无 | string[] |
| getLayers | 无 | string[] |
| setGeoJSON | id: string, data: GeoJSON object | true |
| setPaintProperty | layerId: string, name: string, value: any | true |
| setLayoutProperty | layerId: string, name: string, value: any | true |
| setFilter | layerId: string, filter: expression array | true |
| jumpTo | options: {center?: [lng,lat], zoom?, bearing?, pitch?} | true |
| easeTo | options: {center?: [lng,lat], zoom?, bearing?, pitch?, duration?} | true |
| fitBounds | bounds: [[west,south],[east,north]], options?: {padding?, duration?} | true |
| getCamera | 无 | camera object |
| getBounds | 无 | bounds object |
| project | lngLat: [longitude, latitude] | {x,y} |
| unproject | point: [x,y]（原生像素） | {longitude,latitude} |
| queryRenderedFeatures | point: [x,y], options?: {layers?, filter?} | FeatureCollection |
| querySourceFeatures | sourceId: string, options?: {sourceLayer?, filter?} | FeatureCollection |
| setGestures | options: {scroll?, zoom?, rotate?, pitch?, doubleTap?} | true |
| addImage | id: string, base64: string, options?: {sdf?} | true |
| removeImage | id: string | true |

支持的 source/layer 类型、样式属性、GeoJSON、图片尺寸等仍以 [Android 说明](android-usage.md) 为准。这是已实现的 GL JS 风格子集，不是 GL JS 所有重载的逐一复制。addImage 的输入为编码图片而非浏览器 DOM Image。getSources/getLayers/getCamera/setGeoJSON/setGestures 属于兼容辅助方法。iOS 已提供同名、同参数签名的 90 个接口源码，但具体样式属性及表达式子集不同，详见 [iOS 使用指南](ios-usage.md)。H5 使用实际 GL JS Map。

## 原生 SDK 原样访问

如果需要 Native SDK 原本的类型、重载、回调及没有包装的方法，直接访问真正的 SDK 实例：

```uts
const nativeMap = map.getNativeMap()
const nativeStyle = map.getNativeStyle()
// nativeStyle.addSource(Source)、nativeStyle.addLayer(Layer)
// 原生 Source/Layer/PropertyValue 等类型直接从 MapLibre SDK 导入
```

原对象随组件与 Style 生命周期变化，不能长期缓存、销毁或跨线程使用。不要跳过 styleload 去使用 Style。Android 的原生对象为 MapLibreMap / MapView / Style；iOS 为 MLNMapView / MLNStyle。详细见 [Android SDK 能力覆盖](android-sdk-coverage.md) 与 [iOS 使用指南](ios-usage.md)。

官方签名参考：[GL JS Map](https://maplibre.org/maplibre-gl-js/docs/API/classes/Map/) · [Android Native Style](https://maplibre.org/maplibre-native/android/api/-map-libre%20-native%20-android/org.maplibre.android.maps/-style/index.html)。

旧版 execute / executeAsync 保留为低层扩展及兼容接口，不再作为业务代码推荐入口。
