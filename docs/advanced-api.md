# 地图高级 API（Android / iOS）

在 [基础 22 个具名方法](direct-api.md) 之外，新增 68 个具名方法，共 90 个，均采用同名参数签名。以下是插件的业务接口（MapLibre GL JS 风格），不是把两个平台所有原生 SDK 类和重载机械复制成 JS。

另有样式加载快捷方法 `setStyleObject(style: UTSJSONObject/JS object)`，无需把完整 Style 对象手工转成字符串，保留旧 setStyleJSON 兼容。

调用方式保持不变：uni-app x 通过 `getNativeAdapter()` 获取 NativeMapAdapter 同步调用（仅 Native 后端）；nvue 通过组件 ref 调用，返回 requestId 并在 `commandresult` 接收结果。对象/数组直接传，基础类型不要求 JSON 包装。iOS 实现待 Xcode/HBuilderX 类型编译及设备验收。

## 相机、视口与手势

| 方法 | 参数 / 说明 |
|---|---|
| getCenter / setCenter | 无 / center: [lng,lat] |
| getZoom / setZoom | 无 / value: number |
| getBearing / setBearing | 无 / value: number（角度） |
| getPitch / setPitch | 无 / value: number（角度） |
| zoomIn / zoomOut | options?: {duration}；加减一级 |
| panTo | center: [lng,lat], options?: {duration} |
| flyTo | options: {center?, zoom?, bearing?, pitch?, duration?} |
| stop / resetNorth | 无；停止相机动画 / 恢复北向。iOS 用即时重设当前 camera 中止动画 |
| getMinZoom / setMinZoom | 无 / value: number |
| getMaxZoom / setMaxZoom | 无 / value: number |
| getMinPitch / setMinPitch | 无 / value: number |
| getMaxPitch / setMaxPitch | 无 / value: number |
| getPadding / setPadding | 无 / {left?,top?,right?,bottom?}，物理像素 |
| getGestures | 无，返回 scroll、zoom、rotate、pitch、doubleTap |
| isStyleLoaded | 无，返回 style 是否已就绪 |
| getStyleJSON / getStyleURL | SDK 提供的样式 JSON / URL，不能保证所有运行时增量编辑都被序列化 |
| getTileCacheEnabled / setTileCacheEnabled | 无 / enabled: boolean |
| getPrefetchesTiles / setPrefetchesTiles | 无 / enabled: boolean |
| isCompassEnabled / setCompassEnabled | 无 / enabled: boolean |
| isLogoEnabled / setLogoEnabled | 无 / enabled: boolean |
| isAttributionEnabled / setAttributionEnabled | 无 / enabled: boolean |

动画耗时为毫秒。相机参数遵守当前缩放/俯仰范围，屏幕坐标和 padding 与原生 MapView 物理像素一致。图层样式单位由各平台 SDK 定义。隐藏标志或署名不能免除地图数据来源的署名和许可证义务。

## 数据源、图层、图片、样式属性

| 方法 | 参数 / 说明 |
|---|---|
| hasSource / hasLayer / hasImage | id: string，返回 boolean |
| getSource | id: string；返回原生来源元数据 {id,type,url}，不是完整 Source 代理 |
| getLayer | id: string；返回 {id,type,source,source-layer,minzoom,maxzoom,visibility} |
| setLayerZoomRange | id: string, minzoom: number, maxzoom: number |
| getPaintProperty / getLayoutProperty | id: string, name: string；返回实际 SDK 属性值/表达式，未设置时可为 null |
| getFilter | id: string；返回原生过滤表达式，或 null |
| setGeoJSONURL | id: string, url: string；修改 GeoJSON 来源 URL |
| updateImageSource | id: string, url: string, coordinates?: number[][]；修改影像 URL 和四角 |
| queryRenderedFeaturesInBounds | bounds: [[x1,y1],[x2,y2]], options?: {layers?,filter?}；返回框内 FeatureCollection |

已有 addSource 派生支持 image 与 raster-dem，addLayer 支持 hillshade：

```js
map.addSource('overlay', {
  type: 'image',
  url: 'https://your-service.example/orthophoto.png',
  // 左上、右上、右下、左下。经纬度顺序 [longitude,latitude]
  coordinates: [[114,22.6],[114.2,22.6],[114.2,22.4],[114,22.4]]
})
map.addLayer({id:'orthophoto',type:'raster',source:'overlay'})
map.updateImageSource('overlay', 'https://your-service.example/new-photo.png')

map.addSource('dem', {
  type:'raster-dem',
  tiles:['https://your-service.example/dem/{z}/{x}/{y}.png'],
  tileSize:256, encoding:'mapbox'
})
map.addLayer({id:'shade',type:'hillshade',source:'dem',
  paint:{'hillshade-exaggeration':0.6}})
```

tiles 形式 raster-dem 支持 mapbox 或 terrarium 编码参数。TileJSON URL 形式的编码遵循 SDK/TileJSON 能力，不保证覆写。hillshade 地形阴影不等同于 3D terrain。

getPaintProperty/getLayoutProperty 在两个平台各映射 85 个已核对的原生属性，另含 visibility。Android 可直接设置更多 Style Spec 属性；iOS 具名 setter 按安全白名单验证，具体见 [iOS 使用](ios-usage.md)。其他原生属性及表达式通过真实 SDK 访问或完整 Style JSON。

## 要素状态和聚类

| 方法 | 参数 |
|---|---|
| setFeatureState | target: {source:string,sourceLayer?:string,id:string/number}, state: object |
| getFeatureState | target: 同上 |
| removeFeatureState | target: 同上, key?: string；省略 key 清除该要素全部状态 |
| resetFeatureStates | id: string, sourceLayer?: string；清除整个 GeoJSON 源或指定 vector source-layer 的要素状态 |
| getClusterChildren | id: string, clusterId: number |
| getClusterLeaves | id: string, clusterId: number, limit?: number=100, offset?: number=0 |
| getClusterExpansionZoom | id: string, clusterId: number |

```js
map.setFeatureState({source:'points',id:'feature-1'},{selected:true})
map.getFeatureState({source:'points',id:'feature-1'})
map.removeFeatureState({source:'points',id:'feature-1'}, 'selected')
```

要素需要稳定 ID；vector 源必须指定 sourceLayer。要素状态暂存于地图，不等同 GeoJSON 属性，不自动持久化。需配合包含 feature-state 的原生/完整 Style Spec 表达式渲染。聚类在创建 GeoJSON source 时明确开启 cluster。clusterId 从当前地图加载的聚类要素 properties.cluster_id 获得，源数据改动或缩放后旧 clusterId 可能失效；只查询当前已加载的聚类，不伪造数据。limit 1–1000。

## 用户定位与跟踪

| 方法 | 参数 |
|---|---|
| setUserLocationEnabled | enabled: boolean |
| isUserLocationEnabled | 无 |
| getUserLocation | 无，返回 {longitude,latitude,accuracy,timestamp} 或 null |
| setUserTrackingMode | mode: 'none' / 'follow' / 'heading' / 'course' |
| getUserTrackingMode | 无 |

Android Manifest 声明前台粗略/精确定位权限；业务 App 必须自己按所需权限向用户申请。iOS 在 App Info.plist 配置 NSLocationWhenInUseUsageDescription 并通过业务获得前台定位授权。插件不会自动请求权限，不请求后台定位；未授权启用定位返回 PERMISSION_REQUIRED。启用成功后再设置跟踪模式。定位数据只返回给调用页面，无上传逻辑。定位样式、精确度及权限撤销行为需要实际设备验证。

## 离线区域（异步）

| 方法 | 参数 |
|---|---|
| createOfflineRegion | options: {name,styleURL,bounds:[[west,south],[east,north]],minZoom?,maxZoom,maxBytes?,pixelRatio?} |
| listOfflineRegions | 无，列出本插件创建的离线区域元数据 |
| getOfflineRegionStatus | id: string，获取真实 SDK 下载状态 |
| resumeOfflineRegion | id: string，明确开始或恢复下载 |
| pauseOfflineRegion | id: string，暂停 |
| deleteOfflineRegion | id: string，删除指定区域，释放可回收的瓦片和资源 |

这六个方法立即返回 `{ok:true,data:{operationId}}`（nvue 先在 commandresult 返回相同对象），异步完成通过 mapEvent 的 `offlineresult` 事件回传 `{operationId,response:{ok,data/message/code}}`，进度通过 `offlineprogress`，下载失败通过 `offlineerror`。创建是独立操作，**不会开始下载**。

```js
const accepted = map.createOfflineRegion({
  name:'深圳测试区',
  styleURL:'https://your-service.example/style.json',
  bounds:[[114.0,22.4],[114.2,22.6]],
  minZoom:8, maxZoom:12, maxBytes: 128 * 1024 * 1024
})
// offlineresult 返回创建的区域 id，确认后由业务显式调用：
map.resumeOfflineRegion(regionId)
// 进度字段 id、active、complete、completedResources、requiredResources、
// completedBytes、completedTiles、requiredResourcesPrecise、limitReached（达到限制时）
map.pauseOfflineRegion(regionId)
```

区域指定绝对 HTTP(S) styleURL、非跨反经线 bounds、整数 zoom 0–22。默认 maxBytes 512 MiB，可设置 1 MiB–2 GiB。估算每种瓦片源超过 100,000 张时拒绝创建，以避免误触发巨大下载；实际资源数、存储大小、并发下载量取决于样式和供应方。达到 maxBytes 后请求暂停（并非精确磁盘硬限制，已有缓存与并行请求可能使实际存储超出）。iOS 像素比由设备决定，pixelRatio 仅 Android 支持；iOS 删除后底层缓存可能继续保留共享资源。地图组件卸载时暂停它拥有的下载；仅管理插件自己的区域，不清理其他业务缓存。离线下载前由业务核对服务商许可、网络和空间。现阶段未做实际瓦片下载验收。

## 尚未等价封装的原生能力

Android 与 iOS 的 SDK 类、内部回调、重载和异步模型不同。开放的具名方法有 **90** 个，仍不等于 GL JS/Native 全量接口。没有安全等价的直接图层重新排列、3D terrain、完整自定义渲染和静态快照等尚未单独包装；不能用清除重载整个地图来冒充 moveLayer。uni-app x 可使用 getNativeMap / getNativeMapView / getNativeStyle 及 ext.* 自定义原生命令，传统 nvue 可注册同名原生扩展。完整 Android SDK 签名见 [清单](android-sdk-api-inventory.md)。

## 测试

- `scripts/check_android_core.py`：真实 Android Maven SDK Kotlin 编译（不含 HBuilderX）。
- `scripts/check_ios_api.py --sdk-zip ... --swift-syntax`：双端具名签名、固定 iOS 头文件和 Swift 语法检查；不等于 Xcode 编译。
- `examples/x/pages/advanced-api/index`：新增示例运行页，覆盖相机、图层、属性、状态、框查询、无权限位置检查及非法离线区域，避免未经用户操作启动下载。需 Android/iOS 实际基座运行回归。

## H5 与微信小程序

H5 控制器的 `getRawMap()` 返回真实 MapLibre GL JS Map；`getMap()` 返回统一 Promise API；全部标准 GL JS 方法与参数以其原生 Web SDK 为准，调用者不需要再走 JSON 命令。Web 不能直接复用 Native 离线瓦片库或 Swift/JVM 对象；但已用独立的 CacheStorage/IndexedDB 和浏览器定位实现相同的 15 个方法，详见 [Web 平台服务层](web-services.md)。微信小程序仍采用独立 web-view 渲染页，未将原生地图对象透传至小程序 JS。
