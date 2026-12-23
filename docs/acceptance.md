# 验收清单

当前本地检查仅覆盖源码结构、JSON、H5 构建（若工具可用）；没有 HBuilderX/Xcode/真机。以下未验证的行不得视为通过。

| 验收项 | Android nvue | iOS nvue | Android x | iOS x | H5 | 微信 |
|---|---|---|---|---|---|---|
| 编译/打包/依赖解析 | 待验 | 待验 | 待验 | 待验 | 待验 | 待验 |
| 样式加载、底图出现 | 待验 | 待验 | 待验 | 待验 | 待验 | 待验 |
| 缩放、拖拽、相机方法 | 待验 | 待验 | 待验 | 待验 | 待验 | 待验 |
| 页面离开再进入 10 次 | 待验 | 待验 | 待验 | 待验 | 待验 | 待验 |
| 后台恢复 / 双地图 / 释放 | 待验 | 待验 | 待验 | 待验 | 待验 | 待验 |

记录 HBuilderX/OS/微信基础库版本、使用的基座和 SDK 版本、最先出现的错误。原生编译通过之前不发布插件市场，也不启用会消耗远端 Actions 额度的构建流程。

## 本地验证（第一阶段）

- 根插件到两个原生示例的同步脚本：通过。
- JSON 配置、Android manifest XML 解析和插件入口静态检查：通过。
- H5 URL 参数测试（2 项）：通过。
- H5 Vite 生产构建（含相对资源路径）：通过。
- 浏览器运行验证：本机 Chromium 可执行文件缺失，未能启动；真实 WebGL、瓦片和微信 WebView 仍待验。
- 原生 HBuilderX/手机验证未执行；源代码和 SDK 依赖版本仍需实机编译核对。

## 第二阶段验证

- Android Kotlin NativeMap 独立编译检查：通过（真实 MapLibre Android 13.6.1 AAR、Kotlin 2.2.21 和 Android 14 框架类；不等同于 HBuilderX 插件编译或 APK）。
- iOS：已对照固定版本 6.31.0 的 MLNMapView 和 MLNMapViewDelegate 头文件，未在 Xcode 编译。
- H5：相机、合法/非法 Style JSON、点击/相机/样式事件与重复释放行为新增 2 项自动测试；其模拟 Map 实例不代替浏览器地图渲染。
- 原生示例新验收：切换网络底图与离线 GeoJSON 样式，确认点、线、面分别可见；检查 styleload 后操作、点击坐标、相机事件、错误回调和组件销毁后无回调。
- 可复现 Android 核心检查：`python3 scripts/check_android_core.py`（首次需要 Java 21 和下载 Maven 公共依赖）。此脚本不触发 GitHub Actions，也不生成 APK。
- H5 本轮全部 4 项 Node 测试及 Vite 构建通过。Playwright 浏览器下载在当前环境被拒绝（HTTP 403），WebGL 实际渲染仍待验证。
- 已调查 DCloud 官方 Linux CLI；发行包约 1.4 GB，当前环境没有 HBuilderX/Android SDK，完整宿主打包仍须在配置好的工具链中验证，iOS 需要 macOS/Xcode。

## Windows HBuilderX host build (5.34, Android)

- Classic uni-app (nvue): compile-only succeeded, 46.26 s.
- uni-app x (VDOM / uvue): compile-only succeeded after explicit watcher getter/callback types, 19.68 s.
- MapLibre Android dependencies resolved. HBuilderX dependency cache initially contained a missing instrumented annotations JAR; validated same-version non-instrumented JAR and repaired only the generated plugin cache entry, then retried. This is an environment issue, not an app dependency requirement; do not delete shared caches.
- Emulator detected: Android API 32, x86_64; MapLibre 13.6.1 AAR contains x86_64 libmaplibre.so.
- Actual runtime remains unverified: HBuilderX explicitly warned third-party native SDK/resources need a custom debug base; compile-only did not install or run the app. iOS remains unverified.

## Android standard-base debug without packaging

- First HBuilderX x direct run reached the component but produced NoClassDefFoundError for org.maplibre.android.maps.MapView$OnDidFailLoadingMapListener. This confirms the standard base does not contain the SDK, consistent with HBuilderX warnings.
- After adding NativeMapHost, both x and classic compiled, synced and opened on emulator (API 32). UI hierarchy confirmed the explicit SDK-unavailable placeholder. Tapped camera and GeoJSON style buttons on each; app remained foreground with its same process and no new MapLibre linkage crash.
- nvue sample width changed from percentage to 750rpx; measured placeholder width increased from 400 px to screen width 1440 px on this emulator.
- Real MapLibre rendering, SDK resource loading, event execution and iOS remain unverified. No cloud/local custom packaging performed, per user instruction.

## Local AAR versus Maven dependency (HBuilderX 5.34, Android standard base)

Isolated experiment (not committed as binaries): copied MapLibre Android 13.6.1 AAR, gestures 0.0.4 AAR, GeoJSON 6.0.1 JAR and Turf 6.0.1 JAR into the test plugin's local libs directory; removed the direct MapLibre Maven SDK dependency and retained its other external transitive dependencies. HBuilderX compile and device launch succeeded without packaging, but emulator UI still showed NativeMapHost's SDK_UNAVAILABLE placeholder. The compiler extracted AAR contents under the generated aar directory, including classes.jar and four ABI-specific libmaplibre.so files. Inspected all four generated DEX files with the Android SDK dexdump: no definition of org.maplibre.android.maps.MapView existed; NativeMap and NativeMapHost classes were present. Merely embedding the AAR is not enough to make the standard base load the SDK on this setup. Keep Maven dependency in the canonical plugin, consistent with DCloud's guidance.

Reference: [DCloud UTS native dependency documentation](https://uniapp.dcloud.net.cn/plugin/uts-for-android.html). The public [cmk-Mapbox navigation plugin](https://ext.dcloud.net.cn/plugin?id=28551) also documents Maven-based vendor SDK delivery, a thin Android bridge AAR and a custom debug base requirement; it is not evidence for direct standard-base Mapbox rendering. No plugin purchase or custom packaging was performed.

## Custom Android debug base (HBuilderX 5.34)

- Cloud build produced a 29.3 MB APK containing arm64-v8a and x86_64 MapLibre native libraries. The x base installed and launched successfully, reached the MapLibre native surface, then crashed with `java.lang.Error: No Vulkan compatible GPU found` on the API 32 x86_64 emulator. This is no longer the SDK missing error.
- MapLibre Android 13 defaults to Vulkan. Switch the plugin dependency to the official `android-sdk-opengl:13.6.1` for broader GPU compatibility. A fresh base with this dependency is required; native rendering is not yet verified. See [MapLibre artifacts](https://maplibre.org/maplibre-native/android/examples/artifacts/).
- For repeated local builds, use the version-matched DCloud VDOM Android native SDK and Android Studio, as described in [native debugging](https://doc.dcloud.net.cn/uni-app-x/native/debug/android.html). Do not use the existing Vulkan base for OpenGL validation.
- OpenGL AAR resolved (both target ABIs present); HBuilderX x compile-only passed in 47.255 s after backing up one inconsistent gestures transform. No OpenGL APK has been generated yet.

## Android local OpenGL debug base (HBuilderX 5.39, 2026-12-22)

- DCloud 5.39 VDOM native SDK with AGP 8.12.0, Gradle 8.13, JDK 21 and Android SDK 36 assembled a 39.9 MB debug APK locally. The `tools/android-local-debug` template uses the official SDK AARs without committing them. OpenGL and DCloud UTS libraries for the two target ABIs were verified.
- HBuilderX 5.39 installed the Android UTS extension, compiled the x project and used `--playground custom --customType device --packageName com.auimus.maplibreuts.localdebug` to sync into the installed APK on the API 32 emulator. No subsequent cloud pack required.
- Actual native OpenGL render observed: online demo tiles show land, coastline and Hong Kong label; switching to the offline Style JSON draws a red circle, blue line and translucent green polygon. Dragging the map visibly moved all three features. Switching back to the online style restored the basemap. App process remained alive through the tests. This verifies SDK loading, real map rendering, style switching, camera positioning and drag handling on uni-app x Android, not iOS, classic native rendering, event callback contract or release packaging.
## Android API integration milestone (2026-12-22)

- On HBuilderX 5.39 + local OpenGL debug base, the x Android API test page reported `MAP_API_ALL_PASS 28`. Direct operations verified: GeoJSON data source CRUD, point/line/fill layer insertion and removal, paint/layout/filter updates, duplicate-ID rejection, image validation/add/remove, projection, visible bounds, source query, rendered feature query before and after updating feature properties, camera jump/ease/fit and gestures. The visual test showed the updated purple point and retained line/fill.
- Actual map click, long-click and cameraidle events arrived with coordinates and map-local pixel data. No application crash in the tests.
- Android native access page directly retrieved `MapLibreMap` and `MapView` in UTS and changed/read an SDK setting not exposed as a JSON command; the emulator reported `NATIVE PASS zoom=9.0 width=1440`. The method inventory was generated from the actual pinned OpenGL AAR classes.jar (297 public JVM types in the selected API packages, 2694 public signatures including constructors/overloads/internal JVM-public declarations). The facade does not claim all signatures are separately wrapped.
- nvue has matching Android command bridge and a separate asynchronous `commandresult` demo. Full nvue native runtime verification still requires a classic uni-app base and is not equivalent to the verified x host. iOS remains unverified.
### Main-thread bridge and extensibility regression

- Classic nvue compile passed on HBuilderX 5.39. Standard-base testing revealed that classic component method calls may execute on a Weex worker thread. The native host now dispatches rendering operations and async command events onto Android's main Looper and rejects synchronous off-main calls with WRONG_THREAD. Retesting on the standard base delivered both SDK_UNAVAILABLE and a `commandresult` error envelope with the correct request ID; no fireEvent thread exception. This proves the JS bridge diagnostic path, not classic native map rendering.
- A classic local debug host assembled from the provided 5.39 Android SDK (AGP 8.12, Gradle 8.13). The APK was not installed because no AppKey was configured and the owner explicitly deferred classic native-base testing. The source-only template is at tools/android-classic-local-debug; the owner must supply their official AppKey before native runtime testing.
- x regression after main-thread/extension changes: direct SDK call using getPrefetchZoomDelta/setPrefetchZoomDelta and the registered ext.sample.prefetchZoom handler returned `NATIVE PASS zoom=9.0 width=1440 EXT PASS` on the actual 5.39 OpenGL base. Returned to the API test page and reran `MAP_API_ALL_PASS 28` in the same app process. No second cloud package or fees.
- The HBuilderX dependency resolver twice appended extracted `jar` directories inside Gradle's immutable MapLibre transform cache, producing inconsistent-workspace errors on re-resolve. We backed up only the identified MapLibre sidecar directories and retained/ restored the actual AAR and metadata. This was a local tooling issue, not a source/API requirement. Do not delete shared Gradle caches or disable security software.
## Named Android API (HBuilderX 5.39, 2026-12-22)

- Exposed 22 existing operations as named methods accepting object/array/primitive arguments. UTS returns a structured result object; nvue receives request IDs and async commandresult. Legacy JSON transport stays internal/available for compatibility.
- uni-app x: actual local OpenGL 13.6.1 custom debug base, Android API 32 emulator, `pages/direct-api/index`: **DIRECT PASS 29 / 29**. Verified component getMap and named method, real SDK style handle, source/layer insertion/removal, paint/layout/filter updates, camera/gesture/projection, images, source and rendered queries, duplicate/invalid arguments, beforeId layer order, filtered query, and updated GeoJSON.
- Classic nvue: named methods and updated test page compiled successfully with HBuilderX 5.39; true Native-base runtime remains intentionally untested. The dependency resolver initially hit generated AndroidX Gradle transform sidecars (activity/savedstate); moved only these exact `transformed/jar` directories to a backup, preserved source AARs and metadata, and recompiled. No new custom APK or cloud build was needed.
- Usage: [Direct API guide](direct-api.md). iOS implementation of these methods is not claimed.
## iOS named API implementation (2026-12-22)

- iOS NativeMap, NativeMapCommands, NativeMapStyle, NativeMapStyleProperties and NativeMapExtensions implement the 22 Android named method signatures, incremental native style operations, pixel projection, camera/gestures, query, bounded images, async request IDs and borrowed native map/style access. The shared direct-API test page now targets both platforms.
- Verified using the official iOS v6.31.0 dynamic XCFramework archive: 22 named UTS and nvue signatures match Android; 79 native style-property mapping declarations and 30 other SDK declarations checked. Tree-sitter Swift grammar parsed all five Swift files without syntax errors. This is only static verification; Swift importer/typechecking, HBuilderX plugin compilation and iOS rendering/runtime have not been tested.
- `scripts/check_ios_api.py --sdk-zip <archive> --swift-syntax` reproduces static checks. `scripts/check_ios_native.sh <xcframework>` provides a macOS/Xcode native compiler check. The real iOS build is pending a Mac toolchain; no cloud packaging was triggered. Android's previous 29/29 runtime result is from commit 1ca1c9e; the adjusted cross-platform sample has not been rerun on Android.

## Advanced named APIs (2026-12-22)

- Expanded the 22 direct methods to 90 on both Android and iOS, plus a setStyleObject convenience entry. Added granular camera/gesture controls, native style/source/layer reads, 85 property getter pairs, box queries, feature state, clusters, foreground location/tracking, offline region lifecycle and image/raster-dem + hillshade support.
- Real Android Kotlin typecheck against MapLibre Android OpenGL 13.6.1, Kotlin 2.2.21, Android framework classes, and SDK dependencies passed using scripts/check_android_core.py. The Android compile-only test does not verify HBuilderX UTS compilation or the emulator. Four SDK deprecation warnings concern existing public padding/prefetch methods.
- The official iOS v6.31.0 XCFramework header check passed: 90 matching UTS/nvue signatures and native dispatch entries, 85 property mappings, 73 other SDK declarations; all seven Swift files parsed without syntax errors. Real Xcode typecheck and HBuilderX/device runtime remain pending.
- Added examples/x/pages/advanced-api/index for follow-up runtime checks without initiating location authorization or real offline downloads. Neither that page nor the offline region downloads, location tracking, image or DEM rendering has been executed yet. The previous Android 29/29 direct runtime test was on 1ca1c9e; it is not claimed for the new methods.
- Offline creation is inactive by default, has explicit resume/pause/status/delete and byte/area guards; only plugin-owned metadata is managed. Location requires app-authorized foreground permissions; no automatic prompts or data uploads. See [advanced API](advanced-api.md).
- Web controller additionally exposes its actual GL JS Map via getMap() and accepts object styles. All five Node tests and Vite production build passed (the map bundle size warning remains). Mini-program web-view is still a standalone page, not a Native SDK bridge.

## Portable JS/Native renderer (2026-12-23)

- Shared portable Promise API has 93 named methods (90 existing command methods plus three style/camera helpers); getBackend/getCapabilities expose runtime backend and capability status. All signatures match native on Android/iOS, H5 and nvue JS promise wrapper. Default getMap now returns PortableMapApi, getPortableMap is an alias, getNativeAdapter preserves native-only synchronous and raw access.
- Android host now probes SDK classes and chooses Native or bundled WebView GL JS. The default Android view adapter has no vendor SDK types in its own signature. Local HTML, JavaScript, CSS and the mandatory GL JS 6.23 module worker are gzip-embedded into Kotlin source, no CDN or additional custom-base assets needed for the renderer. WebView has no JavaScript-to-native permission bridge, denies remote document navigation and untrusted HTTP/file access. Kotlin compiler check against actual Android MapLibre 13.6.1 SDK passed including the generated renderer bundle and fallback host.
- Real isolated Chromium + software WebGL2 smoke test on exact generated WebView HTML/JS and request/response protocol: **WEBGL FALLBACK PASS 59**. Verified actual style/source/layer mutations, image add/remove, camera/projection, point/rectangle/source queries, feature state, clustering children/leaves/expansion zoom, controls, errors and unsupported capability response. First run found missing MapLibre GL JS v6 module worker; explicitly bundled worker in both H5 and fallback and reran successfully. 78 supported Web methods; 15 Native-only methods explicitly return UNSUPPORTED_PLATFORM (native offline storage, location/permission and tile cache/prefetch toggle).
- H5/JS: seven Node tests passed, including nvue request correlation; Vite H5 and fallback builds passed. iOS: header/API parity and Swift syntax check across eight files passed; no Xcode or simulator run. WeChat page reuses deployed H5 and forwards supported events through optional official JS SDK; actual domain binding/device verification pending.
- HBuilderX actual standard-base runtime on Android emulator, UTS Promise adapter compilation and Native/JS side-by-side runtime testing remain pending because Windows is offline. No new base/package was built or installed. Test pages examples/x/pages/portable-api/index and examples/classic/pages/portable-api/index are ready for that validation. See [portable API](portable-api.md).

## Web platform services (2026-12-23)

- Added real foreground browser geolocation and tracking, persistent CacheStorage/IndexedDB offline regions, a bounded ambient tile cache and lower-zoom tile prefetch behind the same 93 named portable methods. Capability support depends on secure context and available platform APIs; permission, quota, CORS, resource policy and offline coverage failures are explicit. Native and Web offline stores are separate.
- Twelve Node tests, H5 production build and embedded renderer build passed. Real Chromium WebGL smoke suite passed 108 checks with isolated browser geolocation and a local test tile server, including offline region create/pause/resume/delete, cache persistence across reload with the server unavailable, and actual lower-zoom prefetch requests.
- Android Kotlin compiler check against the real pinned MapLibre SDK passed with the WebView location permission bridge. This is not standard-base HBuilderX UTS compilation or device GPS validation. Android standard-base WebView, iOS and WeChat device runtime still require testing. See [Web platform services](web-services.md).
