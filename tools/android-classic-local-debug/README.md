# Traditional uni-app Android local debug host

This host is separate from the uni-app x host. It is intentionally a debug-only example, not a release APK.

1. Download the official [classic uni-app 5.39 Android SDK ZIP](https://nativesupport.dcloud.net.cn/AppDocs/download/android.html), then run `./prepare-sdk.ps1 -SdkZip <official ZIP path>`.
2. Use JDK 17/21, Android SDK 36, Gradle 8.13+ / AGP 8.12.0. Set ANDROID_HOME or local.properties.
3. Create an official offline AppKey per [DCloud instructions](https://nativesupport.dcloud.net.cn/AppDocs/usesdk/appkey). Bind your test app ID, package com.auimus.maplibreuts.classicdebug (or customize applicationId) and the SHA1 of the actual debug signing certificate. Store AppKey in a private local text file outside git. Set the same app ID in the local example manifest (do not commit the account-specific ID).
4. Run `gradle :app:assembleDebug -PdcloudAppId=__UNI__YOURAPP -PdcloudAppKeyFile=<private key file>`. The host generates dcloud_control.xml for local debug hot reload. An assembly without an AppKey is only a build check, not installable for authorized SDK use.
5. Install the correctly authorized APK; in matching HBuilderX run examples/classic in the custom debug-base mode. The native dependency is MapLibre 13.6.1 OpenGL ES. Keep standard debug server out of release packages.

Status: a local APK assembled successfully (without a configured AppKey, not installed). Full classic native rendering has been deferred at the owner's request. HBuilderX classic 5.39 compiled the new component and command API; on the standard base the SDK-unavailable message and async commandresult callback were verified. No native SDK binaries, vendor resource files, AppKey or certificate are in this repository.