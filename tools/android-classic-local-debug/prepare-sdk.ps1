param([Parameter(Mandatory)][string]$SdkZip)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$z = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $SdkZip).Path)
try {
    $marker = $z.Entries | Where-Object FullName -Match '^Android-SDK[^/]+/SDK/libs/lib\.5plus\.base-release\.aar$' | Select-Object -First 1
    if (!$marker) { throw 'Expected official classic Android SDK ZIP' }
    $prefix = $marker.FullName.Split('/')[0] + '/'
    $pairs = @{}
    foreach ($l in @('lib.5plus.base-release.aar','android-gif-drawable-1.2.29.aar','uniapp-v8-release.aar','oaid_sdk_1.0.25.aar','install-apk-release.aar','breakpad-build-release.aar','utsplugin-release.aar','debug-server-release.aar')) {
        $pairs['SDK/libs/' + $l] = 'app/libs/' + $l
    }
    foreach ($l in @('dcloud_properties.xml','dcloud_error.html')) { $pairs['SDK/assets/data/' + $l] = 'app/src/main/assets/data/' + $l }
    foreach ($l in @('drawable/icon.png','drawable/splash.png','drawable/push.png','values/styles.xml')) { $pairs['HBuilder-Integrate-AS/simpleDemo/src/main/res/' + $l] = 'app/src/main/res/' + $l }
    foreach ($src in $pairs.Keys) { if (!$z.GetEntry($prefix + $src)) { throw "Missing expected classic SDK file: $src" } }
    foreach ($src in $pairs.Keys) {
        $dst = Join-Path $PSScriptRoot ($pairs[$src].Replace('/','\'))
        New-Item -ItemType Directory -Path (Split-Path -Parent $dst) -Force | Out-Null
        [IO.Compression.ZipFileExtensions]::ExtractToFile($z.GetEntry($prefix + $src), $dst, $true)
    }
    Write-Output 'Prepared official classic SDK runtime and resources.'
} finally { $z.Dispose() }