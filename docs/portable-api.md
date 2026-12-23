# 统一 JS / Native API 与自动渲染器选择

目标是写一份业务逻辑，在 Android 标准基座、自定义 Native 基座、iOS Native、H5、微信小程序 web-view 中复用相同的地图调用。不需要业务判断 SDK 是否存在，也不需要自己序列化参数。

## Android 自动选择

| 运行环境 | 渲染器 | 开发方式 |
|---|---|---|
| 标准 HBuilderX Android 运行基座，无 MapLibre Native 类 | 内嵌 WebView + MapLibre GL JS 6.23.0 | 源码自动探测并回退，JS 引擎、worker、CSS 已随插件 Kotlin 源码内嵌 |
| 已安装包含 SDK 的自定义 Native 基座 | MapLibre Native Android OpenGL 13.6.1 | 正常 HBuilderX 运行，复用已有基座 |
| iOS | MapLibre Native 6.31.0 | 仍需 SDK 基座；当前只完成源码/静态检查，iOS WebView 回退未实施 |
| H5 / 微信 web-view | MapLibre GL JS 6.23.0 | 同一 JS API 和渲染代码 |

**当前已实现自动回退源码，尚未在真实 HBuilderX Android 标准基座重跑。** 云端真实 Chromium WebGL 已验证 JS 引擎和相同消息协议，Android Kotlin 已完成 SDK 类型编译；HBuilderX 的 UTS 编译、标准基座内 WebView 加载及实际模拟器运行仍须验收。

默认渲染器在组件初始化时选择，不在绘制中途自动替换已建立的地图。没有 SDK 时直接使用 JS，不加载 NativeMap；如果 GL JS 所需的 WebGL2 也不可用，发出 WEBGL_UNAVAILABLE 错误，不生成虚假地图。Android 缺失 SDK 指**运行基座**不含 SDK；构建工具编译包含 Native 源码的 UTS 插件仍需解析 Maven 依赖。纯 H5/小程序不需要 Native SDK。

## 为什么统一异步

Android Native 方法原来是同步调用，但 WebView JavaScript 跨进程只能异步返回。为了让业务在切换后端时不改变代码，默认 `getMap()` 现在返回 PortableMapApi，每个具名方法返回 `Promise<UTSJSONObject>`（H5/nvue 返回 Promise<普通结果对象>）。参数名称、顺序与已有 90 个具名方法一致，另含 setStyle、setStyleObject、setCamera，以及能力查询。

原有同步 Native UTS 方法仍保留，通过 `getNativeAdapter()` 获取；仅 Native 后端可用。旧 `execute` 是底层兼容入口，JS 回退时同步调用会返回 ASYNC_REQUIRED，不能阻塞主线程等 WebView。

统一结果：
- 成功：`{ok:true,data:...}`。
- 失败：`{ok:false,code:"...",message:"..."}`。
- 修改样式成功表示 SDK 接收了操作，需等新一轮 styleload 才能新增数据源/图层。
- 异步查询应检查 ok，若需要查询刚修改的要素，等待地图渲染更新。
- `map.getBackend()` 返回 native 或 web；`map.getCapabilities()` 返回当前后端所支持/不支持的方法名。

## uni-app x（推荐入口）

```vue
<template>
  <maplibre-map-x ref="map" class="map" @mapEvent="onMapEvent" />
</template>
<script lang="uts">
import { PortableMapApi } from '@/uni_modules/maplibre-map/utssdk/portable-api.uts'

export default {
  methods: {
    async onMapEvent(detail: UTSJSONObject) {
      if (detail.getString('type') != 'styleload') return
      const cmp = this.$refs['map'] as ComponentPublicInstance
      const map = cmp.$callMethod('getMap') as PortableMapApi | null
      if (map == null) return
      const data = {
        type: 'FeatureCollection',
        features: []
      } as UTSJSONObject
      const result = await map.addSource('points',{type:'geojson',data:data} as UTSJSONObject)
      if (result.getBoolean('ok') != true) return
      await map.addLayer({
        id:'points-layer',type:'circle',source:'points',
        paint:{'circle-radius':8,'circle-color':'#2563eb'} as UTSJSONObject
      } as UTSJSONObject)
      await map.setPaintProperty('points-layer','circle-radius',12)
      console.log(await map.getBackend())
    }
  }
}
</script>
<style>.map { width:100%;height:400px; }</style>
```

`getPortableMap()` 是 getMap 的显式别名。推荐直接使用 getMap。原有 `getNativeAdapter()` 支持 Android/iOS 真正的 SDK 对象，并且只在 Native 后端返回；标准基座不会返回假的 JVM Map 对象。

## 传统 nvue

组件 ref 的具名方法仍返回 requestId；使用 JS 适配器取得同一 Promise API：

```js
import {createNvuePortableMap} from '@/uni_modules/maplibre-map/js_sdk/portable-nvue.js'

// onReady
this.map = createNvuePortableMap(this.$refs.map)

// @mapEvent="onMapEvent"
onMapEvent(event) {
  this.map?.handleMapEvent(event)
}

// 等 styleload 后
const result = await this.map.addSource('points', {
  type:'geojson',data:{type:'FeatureCollection',features:[]}
})
if (result.ok) await this.map.addLayer({
  id:'point-layer',type:'circle',source:'points',
  paint:{'circle-radius':8}
})
// onUnload
this.map?.dispose()
```

## H5 / 微信小程序

`web-map/src/controller.js` 的 `createMapController(map).getMap()` 返回相同的 Promise API；`getRawMap()` 返回真正的 GL JS Map，可直接调用所有 GL JS SDK 原生方法。

独立 H5 页面在初始化后提供 `window.maplibreMap`（PortableMapApi），用于本页面业务脚本：

```js
const map = window.maplibreMap
const result = await map.setZoom(10)
console.log(result.ok, await map.getCamera())
```

1. `cd web-map && npm ci && npm run build`。
2. 将 dist 目录部署到自己的 HTTPS 业务域名。worker 文件与 JS/CSS 必须一起部署。
3. 微信小程序平台配置该合法业务域名，把 `examples/wechat/pages/index/index.vue` 的 MAP_PAGE 配置改成实际页面地址。
4. 微信 web-view 使用同一 H5 渲染器及 API。示例的 mp=1 会在微信环境加载官方 JS SDK 并发送 ready/styleload/click/error 事件。微信 postMessage 的接收取决于微信 web-view 生命周期，**不是小程序页面与网页之间的实时 RPC**；地图调用的业务脚本应运行在网页内。如果业务必须在小程序页面中直接实时操作地图，要另做 Canvas/WebGL 适配或服务端通信协议。

小程序尚未部署到用户的实际业务域名或在微信开发者工具验收，不宣称微信原生 Canvas 版本已完成。

## API 支持范围

同样的 93 个具名方法（90 + 3 个样式/相机入口）都可直接调用；另有 getBackend/getCapabilities。JS 实现 78 个方法，以下 15 个返回 UNSUPPORTED_PLATFORM，不伪造成功或返回虚假数据：

- Native 离线区域 create/list/status/resume/pause/delete 六个方法。
- 用户定位/跟踪 setUserLocationEnabled、isUserLocationEnabled、getUserLocation、setUserTrackingMode、getUserTrackingMode（需要独立浏览器权限与宿主授权桥）。
- Native 瓦片预取/缓存开关 getTileCacheEnabled、setTileCacheEnabled、getPrefetchesTiles、setPrefetchesTiles。

其余 JS 支持的常用数据源、图层、属性、相机、投影、查询、聚类、要素状态、影像、DEM 和地图控件均按 [基础 API](direct-api.md) 和 [高级 API](advanced-api.md) 的相同签名。Web/Native Style Spec 的具体属性类型、字形、渲染及事件可能有差异；Web 服务需要 CORS 和 HTTPS，WebView 需要 WebGL2；因此不只是性能差距。Web 端物理像素与 CSS 像素按设备像素比转换。Native SDK 对象只在 Native 后端可用。

## 内嵌 JS 的构建与验证

标准基座无需另外下载 GL JS CDN、打包资源 AAR 或生成新的 Native 基座，HTML/JS/worker/CSS 被压缩为可随 UTS Kotlin 源码编译的 FallbackWebAssets.kt。更新 Web 渲染源后：

```sh
python3 scripts/generate_portable_api.py
cd web-map && npm ci && npm run build:fallback
cd .. && python3 scripts/embed_web_fallback.py
python3 scripts/check_portable_api.py
python3 scripts/sync_examples.py
```

Android WebView 只加载本地嵌入的受控页面，通过 evaluateJavascript 与轮询消息队列通信；没有向网页暴露 JavascriptInterface 或其他 Native 权限。限制远程页面跳转、HTTP 混合内容、文件访问及地理位置权限。外部 HTTPS 地图资源仍由浏览器正常获取并遵守 CORS。

验收页面：
- `examples/x/pages/portable-api/index`：在 HBuilderX 分别选择标准/自定义基座，预期 PORTABLE PASS 13 / 13（web/native）。
- `examples/classic/pages/portable-api/index`：同样 JS API 的 nvue 调试页，预期 PORTABLE PASS 5 / 5。
- `web-map/scripts/smoke-fallback-browser.mjs`：真实 Chromium WebGL2，通过与 Native WebView 一致的消息协议执行地图方法。需要独立测试安装 puppeteer-core、@sparticuz/chromium 并配置 BROWSER_SMOKE_NODE_MODULES，或提供 Chromium 可执行文件。不是 Android WebView 真机测试。

详情：[MapLibre GL JS v6](https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/) · [Android WebView 开发](https://developer.android.com/develop/ui/views/layout/webapps/webview)。
