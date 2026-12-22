param([Parameter(Mandatory)][string]$SdkRoot)
$ErrorActionPreference = 'Stop'
$source = Join-Path (Resolve-Path -LiteralPath $SdkRoot).Path 'SDK\libs'
$names = @('uts-runtime-release.aar','android-gif-drawable-1.2.30.aar','app-common-release.aar','app-runtime-release.aar','breakpad-build-release.aar','dcloud-layout-release.aar','framework-release.aar','uni-exit-release.aar','uni-getAccessibilityInfo-release.aar','uni-getAppAuthorizeSetting-release.aar','uni-getAppBaseInfo-release.aar','uni-getSystemSetting-release.aar','uni-openAppAuthorizeSetting-release.aar','uni-prompt-release.aar','uni-storage-release.aar','uni-getDeviceInfo-release.aar','uni-getSystemInfo-release.aar','uni-rpx2px-release.aar','uni-theme-release.aar','uni-convert2AbsFullPath-release.aar','uni-crash-release.aar','debug-server-release.aar')
foreach ($name in $names) { if (!(Test-Path -LiteralPath (Join-Path $source $name))) { throw "Missing SDK library: $name" } }
$target = Join-Path $PSScriptRoot 'app\libs'
New-Item -ItemType Directory -Path $target -Force | Out-Null
foreach ($name in $names) { Copy-Item -LiteralPath (Join-Path $source $name) -Destination (Join-Path $target $name) }
Write-Output 'Prepared DCloud SDK libraries for debug only.'