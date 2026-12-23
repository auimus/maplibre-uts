#!/usr/bin/env python3
"""Embed the Vite fallback build in Kotlin source, so HBuilder hot-sync needs no assets/AAR.
Run npm ci && npx vite build --config vite.fallback.config.js beforehand.
Gzip encoded chunks stay below JVM's constant-pool UTF-8 limit.
"""
from pathlib import Path
import base64
import gzip
import hashlib
import mimetypes
import json
ROOT=Path(__file__).resolve().parents[1]
dist=ROOT/'web-map/dist-fallback'
output=ROOT/'uni_modules/maplibre-map/utssdk/app-android/FallbackWebAssets.kt'
assert (dist/'fallback.html').is_file(), 'Build web-map/dist-fallback first'
files=sorted(p for p in dist.rglob('*') if p.is_file())
content=['''package uts.sdk.modules.maplibreMap

// GENERATED from the pinned MapLibre GL JS/Vite fallback build.
// License: see web-map/THIRD_PARTY_LICENSE_MapLibre_GL_JS.txt.
import android.util.Base64
import java.io.ByteArrayInputStream
import java.util.zip.GZIPInputStream

internal object FallbackWebAssets {
    data class Asset(val mime: String, val bytes: ByteArray)

    fun get(path: String): Asset? = when (path) {''']
functions=[]
for i,p in enumerate(files):
    path='/'+p.relative_to(dist).as_posix()
    mime={'.mjs':'application/javascript','.js':'application/javascript','.css':'text/css','.html':'text/html'}.get(p.suffix,mimetypes.guess_type(p.name)[0] or 'application/octet-stream')
    data=p.read_bytes()
    packed=base64.b64encode(gzip.compress(data,mtime=0)).decode()
    chunks=[packed[j:j+16000] for j in range(0,len(packed),16000)]
    content.append(f'        {json.dumps(path)} -> Asset({json.dumps(mime)}, decode(asset{i}()))')
    functions.append('    // sha256 '+hashlib.sha256(data).hexdigest()+'\n    private fun asset'+str(i)+'(): String = arrayOf(\n'+',\n'.join('        "'+c+'"' for c in chunks)+'\n    ).joinToString("")\n')
content+=['        else -> null','    }','',
          '    private fun decode(data: String): ByteArray = GZIPInputStream(ByteArrayInputStream(Base64.decode(data, Base64.DEFAULT))).use { it.readBytes() }',
          *functions,'}']
output.write_text('\n'.join(content)+'\n')
print(f'Embedded {len(files)} files, {output.stat().st_size:,} UTF-8 bytes.')
