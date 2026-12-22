#!/usr/bin/env bash
# macOS only. Pass the extracted official MapLibre 6.31.0 dynamic xcframework.
# Typechecks mixed Swift sources with the actual Apple iOS simulator SDK.
set -euo pipefail
if [[ $# != 1 ]]; then
    echo "Usage: $0 /path/to/MapLibre.xcframework" >&2
    exit 2
fi
root="$(cd "$(dirname "$0")/.." && pwd)"
framework="$1/ios-arm64_x86_64-simulator"
[[ "$(uname -s)" == Darwin ]] || { echo "Requires macOS + Xcode" >&2; exit 2; }
[[ -d "$framework/MapLibre.framework" ]] || { echo "Simulator framework missing" >&2; exit 2; }
# Use the native simulator architecture; Xcode provides UIKit and CoreLocation.
arch="$(uname -m)"
case "$arch" in arm64|x86_64) ;; *) echo "Unsupported architecture: $arch" >&2; exit 2;; esac
sdk="$(xcrun --sdk iphonesimulator --show-sdk-path)"
xcrun --sdk iphonesimulator swiftc -typecheck -sdk "$sdk" \
  -target "$arch-apple-ios15.5-simulator" -F "$framework" \
  -module-name MapLibreUTSNativeCheck "$root"/uni_modules/maplibre-map/utssdk/app-ios/*.swift
echo "Native iOS Swift typecheck passed; HBuilderX compilation and simulator runtime are separate checks."
