# MapLibre UTS Android 使用指南

业务调用优先使用 [直接调用 API](direct-api.md) 与 [高级 API](advanced-api.md)，共 90 个具名方法，无需手工拼接 JSON 或 execute。

## 1. 接入

本插件在 Android 上通过 MapLibre Native **13.6.1 / OpenGL ES** 渲染，支持传统 uni-app 的 nvue 及 uni-app x 的 uvue（标准组件 VDOM）。Android 最低 API 24（Android 7.0）。本阶段不宣称 iOS、普通 App Vue 页面或微信小程序已实现以下 Android 扩展 API。

1. 将仓库根部的 `uni_modules/maplibre-map` 目录完整复制到项目的 `uni_modules` 下。
2. 在 HBuilderX 中运行项目。原生 SDK 必须进入自定义调试基座或离线正式 APK；标准基座没有 MapLibre Native SDK 时，源码会自动选用内嵌 GL JS WebView 渲染器，需 WebGL2；无渲染能力会明确报错。见 [统一 JS/Native API](portable-api.md)，实际 HBuilderX 标准基座运行尚待验证。
3. 部件必须具有确定的宽度和高度。调试时先用内置演示样式，正式应用请使用有授权的地图 Style、瓦片、字体和精灵资源。
4. Android 依赖默认使用 `org.maplibre.gl:android-sdk-opengl:13.6.1`，不要与默认 Vulkan 工件同时引入。

### 本地调试（uni-app x）

- 推荐 HBuilderX 5.39 + 同版本 VDOM Android 原生 SDK；下载见 [DCloud](https://doc.dcloud.net.cn/uni-app-x/native/download/android.html)。
- [本地调试工程](../tools/android-local-debug/README.md) 可用 Gradle 在本机生成包含 MapLibre 的调试 APK（不包含第三方 SDK 二进制；需自行取得官方 SDK）。安装 APK 后在 HBuilderX 选择自定义基座 → 已安装基座。
- 调试基座仅用于开发，不能上架。修改 UTS/Kotlin 插件源码可通过 HBuilderX 重新同步；修改三方原生依赖、权限、原生资源时需要重建基座。
- 传统 uni-app nvue 需对应传统 uni-app 的自定义基座，不能共用 uni-app x 的宿主。参见[传统版离线调试宿主](../tools/android-classic-local-debug/README.md)。

## 2. 组件

uni-app x：

```vue
<template>
  <maplibre-map-x ref="map" class="map"
    :longitude="114.1" :latitude="22.5" :zoom="9"
    style-url="https://demotiles.maplibre.org/style.json"
    @mapEvent="onMapEvent" />
</template>
<script lang="uts">
export default {
  methods: {
    onMapEvent(detail: UTSJSONObject) {
      const type = detail.getString('type') ?? ''
      const data = detail.getString('json') ?? '{}'
      console.log(type, data)
    }
  }
}
</script>
<style>
.map { width: 100%; height: 500px; }
</style>
```

传统 uni-app nvue 使用 `<maplibre-map>`，属性及 `mapEvent` 名称相同，宽度可设为 `750rpx`。不要在普通 vue App 页直接替换该原生组件。

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| style-url | string | MapLibre 公共演示样式 URL | Style JSON 文档 URL |
| style-json | string | 空字符串 | 完整 Style Spec v8 JSON 字符串，有值时优先于 URL |
| longitude | number | 0 | 经度，WGS84 / GeoJSON |
| latitude | number | 0 | 纬度，限制在 Web Mercator 可显示区间 |
| zoom | number | 1 | 缩放级别 0–22 |

### 原有快捷方法

- `setCamera(lng, lat, zoom)`：立即定位相机。经度在前，纬度在后。
- `setStyle(url)`：加载在线/资源 Style URL。
- `setStyleJSON(json)`：加载完整 Style JSON。必须有 `version: 8`、`sources` 对象和 `layers` 数组。
- `execute(command, args)`：Android 扩展命令，参数皆为字符串，返回 JSON 字符串。该方法不替换原有快捷方法。

切换完整样式后，旧样式运行时添加的数据源、图层不会自动迁移；请在新一轮 `styleload` 后重建。

## 3. Android 扩展 API（底层兼容）

业务侧优先使用 [直接调用 API](direct-api.md)。本节的 execute / executeAsync 仅用于旧代码和低层扩展。

调用方式（uni-app x Android VDOM）：

```uts
const cmp = this.$refs['map'] as ComponentPublicInstance
const result = cmp.$callMethod('execute', 'getCamera', '{}') as string
console.log(result)
```

传统 nvue（JS）：推荐使用跨桥异步接口 `executeAsync(command, args, requestId)`，通过 `mapEvent` 的 `commandresult` 回传，避免依赖 JS 原生桥的同步返回行为。uni-app x Android 同样支持异步模式。

```js
// 组件 ref="map"，绑定 @mapEvent="onMapEvent"
this.$refs.map.executeAsync('getCamera', '{}', 'cam-1')
// onMapEvent(event) 内：
const detail = event.detail || event
if (detail.type === 'commandresult') {
  const {requestId, response} = JSON.parse(detail.json)
  console.log(requestId, response)
}
```

每次调用应生成唯一 requestId；在页面卸载时清理未完成的业务请求。

统一返回值：

```json
{"ok":true,"data":true}
```

```json
{"ok":false,"code":"STYLE_NOT_READY","message":"Wait for styleload"}
```

数据源、图层及查询命令须在 `styleload` 后调用。相机/手势操作须在 `mapready` 后；为兼容业务也可以全部等到 `styleload`。操作不会在尚未就绪时静默排队；失败时应检查返回值。数据上传与渲染由 Native 异步完成，`ok:true` 代表调用已交给 SDK，而非瓦片或要素已绘制。当需要查询刚更新的数据时等待渲染。

### 相机与交互

| command | args JSON 对象字段 | data |
|---|---|---|
| getCamera | {} | longitude, latitude, zoom, bearing, pitch |
| getBounds | {} | west, south, east, north（可见区域外包框） |
| project | longitude, latitude | x, y（MapView 像素） |
| unproject | x, y | longitude, latitude |
| jumpTo | longitude?, latitude?, zoom?, bearing?, pitch? | true |
| easeTo | 同 jumpTo，加 duration?（毫秒，默认300） | true |
| fitBounds | west, south, east, north, padding?（物理像素，默认32）, duration? | true |
| setGestures | scroll?, zoom?, rotate?, pitch?, doubleTap?（boolean） | true |

`jumpTo` / `easeTo` 未提供的字段保留当前值；pitch 限制 0–60°。当前 fitBounds 仅支持不跨越国际日期变更线的范围；地图需完成布局。

### 数据源

| command | args | data |
|---|---|---|
| addSource | id, type, data / url / tiles 及可选配置 | true |
| setGeoJSON | id, data（GeoJSON 对象） | true |
| removeSource | id | true |
| getSources | {} | string[]（ID） |

支持增量 GeoJSON、vector、raster。GeoJSON 的 data 可为对象或 URL；更新接口接受对象。GeoJSON 可选 cluster、clusterRadius、clusterMaxZoom、clusterMinPoints、lineMetrics、maxzoom、buffer、tolerance；vector/raster 使用 url（TileJSON）或 tiles 数组，可选 minzoom、maxzoom、scheme、attribution，raster tileSize 为 256/512。离线整套样式的其他源类型仍可通过 setStyleJSON 使用。删除源前必须删除引用它的图层。

### 图层

| command | args | data |
|---|---|---|
| addLayer | id, type, source?, source-layer?, minzoom?, maxzoom?, filter?, paint?, layout?, before? | true |
| removeLayer | id | true |
| getLayers | {} | string[]（ID） |
| setPaintProperty | id, name, value | true |
| setLayoutProperty | id, name, value | true |
| setFilter | id, filter（表达式数组） | true |

支持增量 background、circle、line、fill、symbol、raster、fill-extrusion、heatmap。除 background 之外需要既有 source。矢量瓦片使用 source-layer；before 在已有图层之前插入。属性使用 MapLibre Style Spec 名称，例如 circle-color、line-width、fill-opacity 或 visibility。支持普通数字、布尔、字符串、常见数字数组及 Style 表达式。表现和表达式兼容性取决于 MapLibre 13.6.1 SDK；复杂样式建议使用完整 Style JSON。符号文本、精灵图标依赖相应字体/精灵资源。重复 ID 返回失败。

下面是创建点图层并实时更新颜色的最小示例，请在 styleload 后执行：

```js
map.addSource('points', {
  type: 'geojson',
  data: {type:'FeatureCollection', features:[
    {type:'Feature', properties:{name:'A'},
     geometry:{type:'Point', coordinates:[114.1,22.5]}}
  ]}
})
map.addLayer({
  id:'point-layer', type:'circle', source:'points',
  paint:{'circle-radius':8, 'circle-color':'#d35439'}
})
map.setPaintProperty('point-layer', 'circle-color', '#2563eb')
```

`execute` 是应用侧对组件同名方法的包装，例如上面的 `$callMethod`。

### 图片与要素查询

addImage 接收 id, base64（PNG/JPEG/WebP，最大 2 MiB、2048 × 2048），sdf?；removeImage 接收 id。添加后可在 symbol 图层的 icon-image 属性中引用该 id。

querySourceFeatures 接收 id、可选 filter；vector 源另需 sourceLayers 字符串数组。返回 GeoJSON FeatureCollection（已加载瓦片中的要素，可能重复，并非完整数据集）。


`queryRenderedFeatures` 返回 GeoJSON FeatureCollection。传入 `longitude, latitude` 或 `x, y`（MapView 本地物理像素，不是页面 CSS / rpx 坐标），可选 `layers: string[]` 限定图层。只查询当前已渲染、匹配的要素，不代表完整源数据。

```js
execute('queryRenderedFeatures', '{"longitude":114.1,"latitude":22.5,"layers":["point-layer"]}')
```

## 4. 事件

`mapEvent` 的 detail 含 `type: string` 与 `json: string`。json 是序列化事件数据。

| type | json 字段 |
|---|---|
| mapready | {}（Android MapLibreMap 实例可用） |
| styleload | {}（样式就绪，可添加源/图层） |
| click / longclick | longitude, latitude, x, y（MapView 内像素） |
| cameramovestart | reason（MapLibre SDK 原因码） |
| cameraidle | longitude, latitude, zoom, bearing, pitch |
| error | message；SDK 缺失时另含 code |
| commandresult | requestId, response（统一结果对象，由 executeAsync 触发） |

单击事件不消费 Native 手势，应用可结合 queryRenderedFeatures 做图层拾取。状态、监听器和地图对象按组件实例隔离；正常卸载时释放原生资源。

### 错误码

| code | 解释 |
|---|---|
| SDK_UNAVAILABLE | 运行基座缺少原生 SDK |
| MAP_NOT_READY | MapLibre 实例尚未初始化 |
| STYLE_NOT_READY | 等待 styleload |
| MAP_DISPOSED | 组件已释放 |
| WRONG_THREAD | 原生同步调用必须在 UI 主线程；nvue 使用 executeAsync |
| INVALID_OPERATION | 参数无效、重复 ID、资源不存在、Native 调用异常等 |
| UNSUPPORTED_COMMAND | 当前平台或命令不支持 |

## 5. 验收示例

`examples/x/pages/api-test/index.uvue` 与 `examples/classic/pages/api-test/index.nvue` 为可运行的增量命令自测页面（经典宿主的实测状态见验收记录），点击“接口自测”后检查结果；可观察点、线、面、更新后的颜色以及相机定位，控制台打印每一项结果。

`examples/x/pages/index/index.uvue` 及 `examples/classic/pages/index/index.nvue` 展示在线样式、离线 GeoJSON 及基础相机操作。具体实测状态看 [验收记录](acceptance.md)。

注意：此版本没有声明完整覆盖 MapLibre GL JS 所有 API。定位权限/用户位置组件、离线区域下载与缓存管理、聚类子要素读取、3D 地形、绘制编辑、截图导出等高级能力需后续按业务实现；无需提前为它们索取设备权限。


## 6. 高级原生访问

Android UTS 可使用 NativeMapAdapter.getNativeMap() 及 getNativeMapView() 直接调用公开 SDK，不受 execute 已封装命令限制。详见 [覆盖与原生扩展约定](android-sdk-coverage.md) 和 [Native access 示例](../examples/x/pages/native-access/index.uvue)。不在普通 JS 中透传 JVM 对象；不自行销毁地图或永久持有借用引用。