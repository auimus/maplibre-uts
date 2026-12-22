# Android local debug host (experimental)

This Gradle host is for developing the uni-app x VDOM example without cloud packaging. It is **not** a production app. Use DCloud's official 5.39 VDOM SDK and matching HBuilderX 5.39. The runtime AARs are not distributed in this repository. MapLibre Android OpenGL ES 13.6.1 is resolved from Maven.

1. Extract the official [Android SDK](https://doc.dcloud.net.cn/uni-app-x/native/download/android.html) and use PowerShell `./prepare-sdk.ps1 -SdkRoot <extracted SDK root>`.
2. Set `ANDROID_HOME` or provide `local.properties` with `sdk.dir`. Use JDK 17 or 21, Android SDK 36, Gradle 8.13+ / AGP 8.12.0.
3. Run `gradle :app:assembleDebug -PdcloudAppId=<appid from examples/x/manifest.json>`. Install the APK in `app/build/outputs/apk/debug` on the test device. This host uses a distinct debug package name to avoid overwriting the cloud base.
4. In matching HBuilderX, run `examples/x` using the already-installed custom base, per [DCloud native debugging](https://doc.dcloud.net.cn/uni-app-x/native/debug/android.html). Do not publish this debug host; it contains a development-only debug server.

Current verification: the local APK assembled successfully from SDK 5.39 with Gradle 8.13, AGP 8.12.0, JDK 21, and SDK 36; its MapLibre OpenGL, DCloud runtime and UTS native libraries were present for arm64-v8a and x86_64. Installed and started on Android API 32. HBuilderX 5.39 then compiled, synced and launched the app on the installed base; online MapLibre tiles and labels, offline GeoJSON point/line/fill and drag interaction were visually verified on the emulator. This template reproduces the build config with a configurable app ID rather than committing a user's local identifier.