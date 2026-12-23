#!/usr/bin/env python3
"""Contract checks for the Native/WebView/H5 Promise API; no simulator required."""
from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parents[1]
sdk=ROOT/'uni_modules/maplibre-map/utssdk'
android=(sdk/'app-android/index.uts').read_text()
native,view=android.split('export class PortableMapViewAdapter',1)
pattern=r"^  (\w+)\(([^\n]*)\): UTSJSONObject \{\n    return this.invokeDirect\("
native_methods=dict(re.findall(pattern,native,re.M))
view_methods=dict(re.findall(pattern,view,re.M))
assert len(native_methods)==90 and native_methods==view_methods
portable=(sdk/'portable-api.uts').read_text()
promise_methods=dict(re.findall(r"^  (\w+)\(([^\n]*)\): Promise<UTSJSONObject>",portable,re.M))
contract_text=(ROOT/'web-map/src/api-contract.js').read_text()
contract=json.loads(contract_text.split('export const API_CONTRACT = ',1)[1].rstrip().rstrip(';'))
assert len(contract)==93
assert set(promise_methods)==set(contract)|{'getBackend','getCapabilities'}
for name,signature in native_methods.items():
    assert promise_methods[name]==signature
    assert [p['name'] for p in contract[name]]==[p.split(':',1)[0] for p in signature.split(', ') if p]
assert contract_text==(ROOT/'uni_modules/maplibre-map/js_sdk/api-contract.js').read_text()
web='\n'.join((ROOT/'web-map/src'/name).read_text() for name in ('portable-api.js','location-service.js','web-resource-service.js'))
for name in contract:
    assert repr(name) in web, name
assert 'org.maplibre.android.maps' not in view, 'Fallback adapter must not reference JVM SDK classes'
for platform in ['app-android','app-ios']:
    assert 'getPortableMap(): PortableMapApi' in (sdk/platform/'index.uts').read_text()
    assert 'executePortableAsync' in (sdk/platform/'index.vue').read_text()
print('PASS: 90 native/view method signatures, 93 portable signatures, H5/nvue contracts match')
