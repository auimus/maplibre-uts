# MapLibre UTS

同一套地图接口，面向 Android / iOS 原生地图、uni-app / uni-app x、H5 和微信小程序。

**状态：0.1.0 开发预览。** Android uni-app x 已在 HBuilderX 5.39 自定义调试基座与模拟器验证真实 MapLibre 渲染及直接 API；传统 nvue 尚未验证真实 Native 基座；iOS 同名具名 API 源码已实现，尚未完成 Xcode/HBuilderX 构建验收。

## 平台

| 平台 | 入口 | 渲染 | 当前状态 |
| --- | --- | --- | --- |
| 传统 uni-app App / nvue | `<maplibre-map>` | MapLibre Native | Android/iOS 源码，真实 Native 基座待验证 |
| uni-app x / uvue | `<maplibre-map-x>` | MapLibre Native | Android 模拟器已验证；iOS 源码已实现，待编译验证 |
| H5 | `web-map/` | MapLibre GL JS | 初始实现 |
| 微信小程序 | `examples/wechat` | H5 web-view | 需要部署 H5 / 合法业务域名 |
| 普通 uni-app App / .vue | 未实现 | | 不等同于 nvue |

原生两套入口共享各平台的一份 NativeMap，首次编译后再确认 easycom 及组件同名的兼容策略。当前接口刻意保持接近 GL JS，但不是完整等价的 MapLibre JS API。

## 最小能力

传入 style-url、longitude、latitude、zoom；实例方法 `setStyle(url)`、`setCamera(lng, lat, zoom)`。Android 已有 ready / error 事件、相机回调、数据源、图层、要素查询等直接 API；离线下载等高级能力可从原生 SDK 扩展。经纬度顺序为 longitude, latitude。演示瓦片只供开发，生产部署需采用有权限的瓦片和样式服务。

## 原生测试

1. 将根目录插件复制进两个独立示例：`python3 scripts/sync_examples.py`。
2. 用 HBuilderX 打开 examples/classic（nvue）和 examples/x（uvue），确保使用支持 UTS 原生混编与 native-view 的版本；首次加入 SDK 依赖需按 HBuilderX 指南构建包含 SDK 的运行基座。
3. Android/iOS 分别运行：地图首次显示、拖拽缩放、切换相机、后台恢复、离开重进、多实例与释放。验证录入 docs/acceptance.md。

Android 初始锁定 MapLibre 13.6.1、iOS 6.31.0；选版及依赖解析须在实际 HBuilderX 构建验证。

## H5 和小程序

```sh
cd web-map
npm ci
npm run dev
npm run build
```

将 dist 部署到自己有权使用的 HTTPS 域名。配置微信小程序业务域名，并将 examples/wechat/pages/index/index.vue 中的 mapUrl 改为部署后的页面地址。web-view 是整页地图，不是微信原生内嵌地图；跨端实时控制暂不承诺。如需任意页面内部 WebGL 原生地图组件，则单独评估 Canvas 移植。

## 结构

- uni_modules/maplibre-map：可复制的 UTS 插件源
- examples/classic、examples/x：独立 App 测试入口，不维护两份核心
- web-map：H5 / 微信 web-view 共用渲染页
- examples/wechat：小程序示例
- docs：设计、验收记录
- scripts：同源同步、静态检查

## 官方资料

- [DCloud UTS 组件](https://uniapp.dcloud.net.cn/plugin/uts-component.html)
- [nvue 兼容模式](https://uniapp.dcloud.net.cn/plugin/uts-component-compatible.html)
- [native-view](https://uniapp.dcloud.net.cn/uni-app-x/component/native-view.html)
- [Android SDK](https://maplibre.org/maplibre-native/android/examples/getting-started/)
- [iOS SDK](https://maplibre.org/maplibre-native/ios/latest/documentation/maplibre-native-for-ios/gettingstarted/)
- [GL JS v6](https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/)

### 第二阶段接口（开发预览）

- `style-json`：完整 MapLibre Style JSON 字符串，存在时优先于 `style-url`；清空后恢复 URL。
- `setStyleJSON(json)`：以完整样式替换当前样式，支持在 Style Spec 中声明 GeoJSON 和点、线、面图层。Android 已实现 addSource/addLayer 等增量接口。
- `mapEvent`：统一事件名称；事件包含 `type` 和 `json`（JSON 字符串），类型包括 `styleload`、`error`、`click`、`cameraidle`。nvue 与 uvue 宿主的实际事件封装仍需真机确认。
- 两个原生示例都添加了独立于外部瓦片服务的 GeoJSON 样式切换，用于隔离 Style Spec 与网络问题。

### 不打包的 Android 标准基座调试

在 HBuilderX 选择标准 Android 基座时，组件现在会检测 SDK 是否存在并自动使用内嵌 GL JS 渲染器；包含 SDK 的自定义基座则使用 Native。业务代码建议采用统一 Promise API，不需要区分渲染器。真实标准基座 WebView 运行还待验证，云端已通过真实 WebGL2 测试。

Android backend: MapLibre 13.6.1 OpenGL ES (org.maplibre.gl:android-sdk-opengl). A custom base must be rebuilt when switching native SDK artifacts.

Android 使用文档：[接入、API 与示例](docs/android-usage.md)。

### Android direct API

[直接调用 API 指南](docs/direct-api.md)：map.addSource(id, source)、map.addLayer(layer)、map.setPaintProperty(id, name, value)。JSON 命令桥仅作为底层兼容入口。

### iOS 使用与调试

[iOS 使用指南](docs/ios-usage.md) · [Android / iOS 统一 API](docs/direct-api.md)。iOS MapLibre 6.31.0 源码提供同一组 90 个具名方法及原生 MLNMapView / MLNStyle 扩展入口。当前仅完成源码合同、官方 SDK 头文件和 Swift 语法核验，需 macOS + Xcode + HBuilderX 验证真实运行。

[高级 API](docs/advanced-api.md)：相机、属性读取、要素状态、聚类、定位、离线区域及影像/DEM。总计 90 个具名方法；新增批次待 Android/iOS 基座运行验收。

### 统一 JS / Native 渲染

[统一调用与 Android 自动回退](docs/portable-api.md)：Android 标准基座 → GL JS，自定义基座 → Native，H5/微信 web-view 复用 JS；getMap() 返回同一个 Promise API，getNativeAdapter() 保留 Native 同步和原生 SDK 访问。

[JS 平台服务层](docs/web-services.md)：在支持 Geolocation、CacheStorage、IndexedDB 的安全上下文中，实现全部 93 个具名接口，包括真实前台定位、瓦片缓存、离线区域和预取。不同后端的存储及权限机制不能完全等价。
