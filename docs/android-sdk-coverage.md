# Android SDK 能力覆盖与扩展约定

目标是 **不因插件封装限制业务实现**，不是把每个 JVM 方法名机械复制成 JS 方法。MapLibre Android 13.6.1 OpenGL ES 的官方类型包含大量重载、监听器、生命周期、渲染内部接口；本插件保留两个层次：

1. **业务层稳定 API**：[具名直接 API](direct-api.md)，如 `addSource(id, source)`、`setPaintProperty(id, name, value)`，对象、数组与基础参数原样传入；`execute` / `executeAsync` 仅作为旧代码和底层扩展兼容入口。
2. **Android 原生扩展入口**：在 uni-app x 的 Android UTS 代码内使用 `NativeMapAdapter.getNativeMap()`、`getNativeStyle()` 与 `getNativeMapView()`。获得 SDK 类型后可按官方接口访问其 Style、Projection、UiSettings、LocationComponent 等对象。任何未进入业务封装的方法，可以在 UTS/Kotlin 原生端实现，而无需重新发明地图功能。

传统 uni-app 的 JS 不能直接持有 Android JVM 对象；新增未封装能力时，将 MapLibre 调用注册为 `NativeMapExtensions` 的 ext.* 原生命令，走统一命令与 `commandresult`，无需改 NativeMapCommands.kt。保持 iOS/H5 的命令名称和数据结构兼容；平台差异如实返回不支持，而不是伪造结果。

## 当前 Android 覆盖情况

| SDK 能力 | Android 命令/原生入口 | 状态 |
|---|---|---|
| MapView / MapLibreMap 生命周期 | 原生组件负责 create/start/resume/pause/stop/destroy；高级开发可借用实例 | 已实现，调用方不得自行销毁 |
| Camera / gesture | setCamera、jumpTo、easeTo、fitBounds、getCamera、getBounds、setGestures | 常用已封装 |
| Projection | project、unproject、getBounds | 常用已封装 |
| Style | setStyle、setStyleJSON、styleload、getSources、getLayers | 常用已封装 |
| Sources | addSource (GeoJSON/vector/raster/image/raster-dem)、setGeoJSON、removeSource、querySourceFeatures | 常用已封装；其他源可使用完整 Style JSON 或 SDK |
| Layers | addLayer (background/circle/line/fill/symbol/raster/fill-extrusion/heatmap/hillshade)、removeLayer、setPaintProperty、setLayoutProperty、setFilter | 常用已封装；其他类型、transition 等待扩展 |
| Images & symbols | addImage、removeImage | 基础已封装，sprite/stretch/content 进阶待扩展 |
| Feature query | queryRenderedFeatures、querySourceFeatures | 基础已封装，Feature state/聚类子要素已有源码封装，待运行验证 |
| Events | mapready、styleload、click、longclick、cameramovestart、cameraidle、error、commandresult | 常用已封装，其余 SDK listener 可原生接入 |
| Location | 原生 LocationComponent | 具名定位/跟踪方法已有源码封装，业务按需处理运行时授权 |
| Offline/cache | OfflineManager/OfflineRegion/storage | 具名离线区域创建、列表、状态、恢复、暂停、删除和进度已有源码封装，待运行验证 |
| Snapshot | MapLibreMap.snapshot / MapSnapshotter | 尚无 JS 包装 |
| Annotation compatibility | SDK Marker/Polyline/Polygon | 尚无单独 JS 包装；推荐 GeoJSON + Style layers |
| Raster DEM / terrain / 3D | Style/Native SDK 支持范围 | 未声称跨端覆盖 |
| Low-level renderer / networking / global options | 官方 SDK 工程级配置 | 不暴露私有或内部状态；全局选项应在初始化之前配置 |

这不是完整跨平台命令覆盖的承诺。完整 SDK 工件的公开 JVM 签名已通过 `javap` 生成：[方法清单](android-sdk-api-inventory.md)。清单包含重载/构造函数、JVM-public 实现类，不等同可在 JS 安全调用的接口数量。新增 SDK 版本时重新生成并做差异审查；逐步提升业务命令覆盖，以实际场景和测试为准。原生访问及 ext.* 注册已通过 Android x 模拟器实测，nvue 标准基座的异步错误回调已验证。

## Android 原生访问约定

- 仅 Android UTS 原生代码使用，普通 JS、小程序、iOS 不直接获得 JVM 对象。
- 在自己的 `native-view` 初始化中创建 `NativeMapAdapter`，或通过组件 `getNativeAdapter()` 取 adapter，等待 `mapready`（访问地图）与 `styleload`（访问样式）；未初始化或已销毁时返回 null。
- 取得的是借用引用，组件拥有对象。禁止应用自行调用 MapView 的 onDestroy/onStart 等生命周期方法、长期静态保存引用或替换组件的宿主。
- Android UI 相关调用在主线程执行。注册的原生监听器须在组件卸载前移除；异步回调须检查组件是否仍有效，并遵守 MapLibre SDK 的线程约定。
- `getNativeMapView()` 面向了解 SDK 的原生工程师，用于高级能力。不建议更改/替换继承链或直接调用内部渲染方法。
- 原生 SDK 见 [MapLibre Android API](https://maplibre.org/maplibre-native/android/api/)。调用签名以所绑定 13.6.1 工件为准。

`examples/x/pages/native-access/index.uvue` 展示直接 Native SDK 的使用。该入口与 JSON 业务接口共享同一 MapLibreMap 实例，避免业务被 facade 阻塞。

## 自定义原生命令

Android UTS 高级开发可通过 NativeMapAdapter.registerNativeCommand(name, handler) 注册 ext.* 命令。handler 接收借用的 MapLibreMap、styleReady 与参数 JSON 字符串，返回带 ok 布尔值的 JSON 结果；它在 Android UI 主线程运行。例如：

```uts
adapter.registerNativeCommand('ext.prefetchZoom', (map, ready, args) => {
  return '{"ok":true,"data":' + map.getPrefetchZoomDelta() + '}'
})
const result = adapter.execute('ext.prefetchZoom','{}')
adapter.unregisterNativeCommand('ext.prefetchZoom')
```

传统 uni-app 原生开发也可从 Android Kotlin/UTS 使用 NativeMapExtensions.register / unregister 注册相同的处理函数，再从 nvue 调用 executeAsync('ext.prefetchZoom', '{}', requestId)。注册名全进程唯一，处理函数必须是无状态的，不得捕获或持有组件、Activity、View 等对象；注册后可供不同地图实例使用，重复注册返回 false，不插入覆盖。扩展回调返回的 ok 需要是布尔值。没有暴露未经审查的反射或字符串任意调用入口。
新增 68 个具名 API 与详细使用说明见 [高级 API](advanced-api.md)，合计 90 个。
