# MapLibre UTS iOS 使用指南

## 接入

- MapLibre Native iOS **6.31.0**，通过 CocoaPods 的 `MapLibre` 依赖引入；插件最低部署版本 iOS 15.5。
- 将根目录 `uni_modules/maplibre-map` 复制到目标项目。示例从根目录运行 `python3 scripts/sync_examples.py` 同步。
- uni-app x VDOM/uvue 使用 `<maplibre-map-x>`；传统 uni-app nvue 使用 `<maplibre-map>`。
- iOS 需要包含 MapLibre 的原生环境，自定义调试基座或官方 iOS SDK 离线原生联调。没有包含 SDK 的标准基座不能作为真实地图运行验证。
- 当前状态：90 个具名接口的 Swift、UTS 和 nvue/uvue 入口已实现，完成静态合同、Swift 语法和官方固定版本头文件核验。**尚未在 Xcode 或 HBuilderX 编译 iOS，也没有真实 iOS 运行结论。**

## 调用方式

与 Android 使用相同的 [直接 API](direct-api.md)，参数中的对象使用 UTSJSONObject 或 JS 对象，基础类型直接传入。收到 `styleload` 后调用：

```uts
import { NativeMapAdapter } from '@/uni_modules/maplibre-map'

const cmp = this.$refs['map'] as ComponentPublicInstance
const map = cmp.$callMethod('getNativeAdapter') as NativeMapAdapter | null
if (map == null) return
const data = {
  type: 'FeatureCollection',
  features: []
} as UTSJSONObject

const result = map.addSource('points', {type:'geojson',data:data} as UTSJSONObject)
if (result.getBoolean('ok') != true) {
  console.log(result.getString('message'))
  return
}
map.addLayer({
  id: 'point-layer', type: 'circle', source: 'points',
  paint: {'circle-radius':8, 'circle-color':'#d35439'} as UTSJSONObject
} as UTSJSONObject)
map.setPaintProperty('point-layer', 'circle-radius', 12)
map.jumpTo({center:[114.1,22.5],zoom:9} as UTSJSONObject)
map.removeLayer('point-layer')
map.removeSource('points')
```

同步方法返回 `UTSJSONObject`，例如 `{ok:true,data:true}`。传统 nvue JS 直接调用同名组件 ref 方法，返回 requestId，异步接收 `mapEvent` 的 `commandresult` 回执；不需要手动生成请求 ID 或序列化输入。页面销毁后停止命令和回调。已有底层 `execute` / `executeAsync` 保留兼容。

## 方法与能力覆盖

| 能力 | iOS 入口及实现 |
| --- | --- |
| 数据源 | `addSource`、`setGeoJSON`、`removeSource`、`getSources`：GeoJSON、vector、raster、image、raster-dem，使用 MLNShapeSource / MLNVectorTileSource / MLNRasterTileSource |
| 图层 | `addLayer`、`removeLayer`、`getLayers`：background、circle、line、fill、symbol、raster、fill-extrusion、heatmap、hillshade；原生 MLNStyle 增量修改，不重载全图样式 |
| 样式 | `setPaintProperty`、`setLayoutProperty`、`setFilter`：固定版本 SDK 的 85 个原生属性映射，另含 visibility；见下方限制 |
| 相机 | `jumpTo`、`easeTo`、`fitBounds`、`getCamera`、`getBounds` |
| 交互及坐标 | `setGestures`、`project`、`unproject` |
| 图像 | `addImage`、`removeImage`：PNG/JPEG/WebP（需系统解码支持），base64 最大 2 MiB、尺寸最大 2048×2048；sdf 对应模板图像 |
| 要素查询 | `queryRenderedFeatures`、`querySourceFeatures`：真实 SDK 查询结果，统一 GeoJSON FeatureCollection |
| 事件 | mapready、styleload、click、longclick、cameramovestart、cameraidle、error、commandresult |

iOS 差异与限制：

- 所有经纬度均按 `[longitude, latitude]`；业务接口的屏幕坐标 x/y 和 fitBounds padding 采用 MapView 物理像素，内部换算 UIKit points。图层属性单位由 MapLibre iOS SDK 决定。
- `fitBounds` 不支持跨反经线的范围，duration 大于 0 开启动画，但原生 fit 方法采用自身的动画时长；`easeTo` 使用毫秒并转换为秒。相机动画、样式及渲染都可能异步完成。
- `setGestures` 的 doubleTap 依赖 SDK 的双击识别器；未发现时返回 UNSUPPORTED_ARGUMENT，不伪装成功。
- 具名样式接口支持常量（包括 hex、rgb()/rgba()、有限颜色名）、literal 数组、常用数字/字符串/布尔属性和经白名单核验的 get 表达式。filter 支持 get/geometry-type 比较以及 all/any/not 组合。其他表达式及属性在此版本明确返回 UNSUPPORTED_ARGUMENT，复杂 Style Spec 可以通过完整 style JSON 或直接 SDK 访问实现。并非完整 GL JS Style Spec 属性覆盖。
- MapLibre iOS 有会抛出 Objective-C NSException 的底层方法，Swift 无法直接捕获该异常。具名接口做类型、范围、ID、来源/依赖及属性名校验，不能保证任意畸形 Style Spec 或 SDK 内部错误都可恢复。正式发布前必须在 iOS 上完成异常输入、图形及生命周期回归。
- 定位、要素状态、聚类及离线区域已新增具名方法，见 [高级 API](advanced-api.md)。快照等尚未独立包装，原生入口按 SDK 使用；自行遵从权限及资源生命周期。

## 完整原生 SDK 访问和扩展

在 iOS UTS 中，可以获得真正的 MapLibre 对象（不是 JS 模拟对象）：

```uts
// map 为 NativeMapAdapter
const nativeMap = map.getNativeMap()     // MLNMapView | null
const nativeView = map.getNativeMapView() // 同一个 MLNMapView
const nativeStyle = map.getNativeStyle()  // MLNStyle | null
if (nativeMap != null && nativeStyle != null) {
  console.log(nativeMap.zoomLevel)
  // 可直接调用 MLNStyle.addSource(MLNSource) 和 addLayer(MLNStyleLayer)
}
```

SDK 原对象由组件持有，必须在 UI 主线程使用。初始化后、`mapready` 以后可访问 map；`styleload` 后可访问 style。切换 style 后旧 style/layer/source 引用不得继续使用。传统 nvue 的普通 JS 不能持有 Swift/Objective-C 对象。

原生 UTS/Kotlin/Swift 可根据平台注册 `ext.*` 自定义命令，供没有具名跨端包装的功能使用。iOS 原生 UTS 示例：

```uts
map.registerNativeCommand('ext.sample.zoom', (nativeMap, _ready, _args) => {
  return '{"ok":true,"data":' + nativeMap.zoomLevel + '}'
})
const result = map.execute('ext.sample.zoom', '{}')
map.unregisterNativeCommand('ext.sample.zoom')
```

注册名全进程唯一，不应让 handler 捕获组件、视图或 Activity；释放前注销。nvue 可调用相应 `executeAsync`。不要将常用业务操作退回字符串命令方式。

## 编译与运行验收

1. 从 [MapLibre 6.31.0 官方发行](https://github.com/maplibre/maplibre-native/releases/tag/ios-v6.31.0) 下载并解压 MapLibre.dynamic.xcframework.zip。
2. macOS/Xcode 中执行 `scripts/check_ios_native.sh /path/to/MapLibre.xcframework`，使用真实 iOS Simulator SDK 独立 Swift 类型检查。
3. 使用 HBuilderX 5.39 及匹配 iOS 原生调试环境打开 `examples/x`，运行 `pages/direct-api/index`。等待 styleload、点击测试按钮，目标为 DIRECT PASS 29 / 29。传统 nvue 示例为 `examples/classic/pages/api-test/index`，按序等待异步请求回执。
4. 静态合同核验（Linux/macOS 均可运行）：`python3 scripts/check_ios_api.py --sdk-zip /path/to/MapLibre.dynamic.xcframework.zip`。若安装了 tree-sitter 和 tree-sitter-swift，可以加 `--swift-syntax` 检查语法。该检查不代表 Swift 类型编译。
5. 真实设备还需验证在线瓦片、离线 GeoJSON 点线面、相机/屏幕投影、点击/长按、切换样式、页面退出重进、重复操作、错误输入与后台恢复。

参考：[MapLibre iOS Native SDK](https://maplibre.org/maplibre-native/ios/latest/documentation/maplibre/) · [DCloud iOS UTS 混编](https://doc.dcloud.net.cn/uni-app-x/plugin/uts-plugin-hybrid.html)。
