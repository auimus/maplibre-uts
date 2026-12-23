# JS 后端的平台服务层

WebGL 渲染器与 Native 使用相同的 93 个具名 Promise API。之前仅在 Native 上实现的 15 个定位/离线/缓存方法，现由 JS 平台服务层提供真实能力（不再固定返回 UNSUPPORTED_PLATFORM）。普通地图业务仍只调用 PortableMapApi，不需要判断渲染器。

`map.getCapabilities()` 按当前环境检测 Geolocation、CacheStorage、IndexedDB 能力。正常安全上下文浏览器可提供全部 93 个方法，但实际使用仍受权限、网络、存储配额、Style Spec 及硬件限制；异常返回结构化错误。

## 定位（5 个方法）

```js
const enabled = await map.setUserLocationEnabled(true)
if (enabled.ok) {
  console.log(await map.getUserLocation())
  await map.setUserTrackingMode('follow')
}
// 页面离开前（或用户主动结束）
await map.setUserLocationEnabled(false)
```

| 方法 | 说明 |
|---|---|
| setUserLocationEnabled(enabled) | 显式启动/停止浏览器 Geolocation.watchPosition；首次定位成功才返回 ok，拒绝权限或超时返回真实错误 |
| isUserLocationEnabled() | 是否正在使用已取得授权和首次定位的定位服务 |
| getUserLocation() | {longitude, latitude, accuracy, timestamp} 或 null（未启用/无结果） |
| setUserTrackingMode(mode) | none/follow/heading/course，与 Native 参数一致 |
| getUserTrackingMode() | 当前选定的跟踪模式 |

定位点使用实际设备提供的位置，绘制于保留的本地图层；拖动地图退出跟踪。course 使用 GeolocationCoordinates.heading（设备运动方向），heading 监听绝对设备方向或 Safari 罗盘，如无有效传感器样本，仅跟随位置，不伪造方位；方向传感器需要权限时只在明确选择 heading 时申请。禁用/页面隐藏或组件卸载停止定位和方向监听，不自动恢复，不向外部服务器上传位置。

安全约束：

- H5/微信 web-view 使用 Geolocation Web API，要求 HTTPS、安全上下文及用户授权，授权受浏览器/微信宿主控制。
- Android 标准基座 WebView 仅允许本插件内嵌的固定 HTTPS origin 调用定位，并且宿主 App 必须已有前台粗略或精确定位权限。WebChromeClient 不主动申请 Android 权限，不开放原生任意方法。调用失败返回 PERMISSION_REQUIRED/LOCATION_UNAVAILABLE。若标准基座没有定位权限声明，业务需要包含相应权限的调试基座；地图渲染仍无须 Native SDK。
- 默认 getStyleJSON、getSources/getLayers 和要素查询不暴露内部定位图层；位置通过专用 getUserLocation 获取。

## 浏览器持久瓦片缓存（4 个方法）

```js
await map.setTileCacheEnabled(true)
await map.setPrefetchesTiles(true)
console.log(await map.getTileCacheEnabled(), await map.getPrefetchesTiles())
// 不再预取：
await map.setPrefetchesTiles(false)
await map.setTileCacheEnabled(false)
```

MapLibre GL JS 通过自定义资源协议加载 HTTP(S) 数据：优先查本插件已创建的离线区域缓存，再查已显式启用的临时瓦片/资源缓存，最后使用 fetch 读取真实数据。需要 MapLibre GL JS WebGL2、CacheStorage；安全上下文下浏览器标准 API 可用时，无须 Native SDK。

- 普通缓存默认关闭，避免无意占用设备空间。开启后最多保留约 64 MiB、256 个资源，按存入顺序淘汰，单个资源最大 16 MiB；关闭停止读写普通缓存并停止预取，不删除已有离线区域。
- 预取需要先开启缓存，否则 CACHE_DISABLED。每次移动结束后去抖 500ms，主动下载视口低一级的 Web Mercator 瓦片，每次最多 64 张，缓存命中跳过；停止预取、隐藏页面、关闭缓存时取消未结束的预取。它不等同于 MapLibre Native SDK 的内部 tile prefetch 算法。
- 仅按完整 URL 缓存公开的 CORS 资源；不缓存 Authorization/Cookie 授权请求，也尊重 Cache-Control: no-store/private/no-cache/must-revalidate。普通缓存按 max-age/Expires 判断新鲜度（缺省五分钟），过期优先重新请求，仅在网络失败时回退允许缓存的旧内容。普通缓存失败（配额耗尽等）不影响正常在线渲染。明确离线下载遇到禁止缓存时报告错误，不绕过服务商限制。
- 浏览器缓存由应用的 Web origin 隔离，可能被操作系统/浏览器回收；WebView、微信 web-view、Native SDK 的磁盘缓存互不共享。业务若需保存带访问 token 的 URL 的离线区，应确保用户授权，登出时删除对应离线区域。

## JS 离线区域（6 个方法）

与 [Native 高级 API](advanced-api.md) 相同的具名签名和结果。区别是 Web 使用 IndexedDB 保存区域元数据，CacheStorage 保存独立资源快照；不依赖 Native 离线 SDK，也不会创建假的离线包。

```js
const accepted = await map.createOfflineRegion({
  name:'深圳区域',
  styleURL:'https://your-tile-service.example/style.json',
  bounds:[[114.0,22.4],[114.2,22.6]],
  minZoom:8,maxZoom:12,maxBytes:128*1024*1024,
  // Web 可选：指定字形范围，减少离线包大小
  glyphRanges:[0,256,19968,20224],
  fontStacks:['Open Sans Regular,Arial Unicode MS Regular']
})
// accepted.data.operationId；offlineresult 回执提供 regionId。
// create 只保存元数据，不下载；业务决定后显式 resume。
await map.resumeOfflineRegion(regionId)
await map.getOfflineRegionStatus(regionId)
await map.pauseOfflineRegion(regionId)
await map.listOfflineRegions()
await map.deleteOfflineRegion(regionId)
```

所有离线操作以 `{ok:true,data:{operationId}}` 立即应答，完成结果通过 `offlineresult` 回传；`offlineprogress` 报告实际资源数、瓦片数、字节、完整状态和覆盖范围；`offlineerror` 报告真实下载错误。H5 页面监听：

```js
window.addEventListener('maplibreEvent', (e) => {
  if (e.detail.type === 'offlineresult' || e.detail.type === 'offlineprogress') {
    console.log(JSON.parse(e.detail.json))
  }
})
```

Android/uni-app 通过组件 mapEvent 接收相同事件；微信小程序 web-view 的业务逻辑在 H5 内运行，不能把微信 postMessage 当即时 RPC。

实现范围：
- HTTP(S) styleURL（生产 HTTPS，HTTP 仅 localhost/127.0.0.1 开发测试），Web Mercator 非跨反经线区域，整数 zoom 0–22；单区域最多约 100,000 个资源，1 MiB–2 GiB byte budget（默认 512 MiB），单资源最多 16 MiB。下载超出限制明确停止，不返回完成。
- 解析样式、TileJSON、XYZ/TMS 矢量/栅格/DEM 瓦片、GeoJSON 来源、影像来源、sprite、常见 glyphs。保留原始 URL 和相对资源路径，使用同一个缓存加载协议，支持页面重启后离线加载。地理数据不上传；只从用户配置的服务下载。
- 有文字标签时默认规划 BMP Unicode 字符范围（0 至 65535，每 256 一组）；可传 glyphRanges（每个为对齐 256 的起始 codepoint）缩小范围；动态 text-font 需要业务显式提供 fontStacks。字形服务缺失或拒绝某范围时不宣称区域完整。超出指定范围的字符、区域外瓦片、超出已指定缩放及设备像素比的资源不保证离线可用。跨反经线、非 Mercator/导入样式和视频、Canvas、自定义源不支持离线规划，会返回明确错误。
- “complete” 表示计划中的所有资源在当前缓存实际完成，并非任何未知扩展、未来样式修改或区域外视口都离线可用。状态会核对已完成缓存是否被系统回收；若资源不齐，显示 evicted/未完整，可重新恢复下载。
- 并发页使用 IndexedDB lease 保护同一区域；暂停/关闭组件会取消下载并保存状态，意外退出后等 lease 过期可重新恢复。删除只清理指定区域和元数据，不清理其他 Web、Native 或业务缓存。
- 使用离线瓦片应遵从数据服务许可、署名和资源用量/费用约定，业务在明确授权后调用 resume。

## 验收

- `npm test`：定位提供者生命周期/拒绝权限、区域参数校验、XYZ/TMS/字形资源规划及统一 API。
- `npm run build:fallback` + `python3 scripts/embed_web_fallback.py`：标准基座内嵌 JS 引擎。
- `web-map/scripts/smoke-fallback-browser.mjs`：真实 Chromium WebGL2、浏览器地理位置测试授权（使用隔离模拟坐标）、本地瓦片服务创建/暂停/恢复，关闭服务后重新打开页面加载缓存，实际低一级瓦片预取、普通缓存持久化及删除测试。没有向第三方瓦片服务发起离线下载。
- Android 实际 System WebView 权限、离线缓存配额和基座运行仍需 HBuilderX 模拟器/真机；微信真实设备及业务域名也需验收。
