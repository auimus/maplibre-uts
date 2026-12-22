"""Compile native Kotlin adapter with actual Maven MapLibre AAR and Android framework classes.
This is a host compiler smoke test, not a replacement for HBuilderX or an APK.
Downloads pinned public Maven artifacts into a user-specified/outside-repo cache.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile
import argparse
import shutil
import subprocess
import tempfile
import json

ROOT = Path(__file__).resolve().parents[1]
ANDROID = ROOT / "uni_modules/maplibre-map/utssdk/app-android"
MAVEN = "https://repo.maven.apache.org/maven2/"
VERSION = "2.2.21"

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, default=Path(tempfile.gettempdir()) / "maplibre-kotlinc")
    args = parser.parse_args()
    cache = args.cache.resolve()
    cache.mkdir(parents=True, exist_ok=True)
    _, artifact, sdk = json.loads((ANDROID / "config.json").read_text())["dependencies"][0].split(":")
    def kotlin(name, version=VERSION):
        return f"org/jetbrains/kotlin/{name}/{version}/{name}-{version}.jar"
    files = {
        f"{artifact}-{sdk}.aar": f"org/maplibre/gl/{artifact}/{sdk}/{artifact}-{sdk}.aar",
        "geojson.jar": "org/maplibre/gl/android-sdk-geojson/6.0.1/android-sdk-geojson-6.0.1.jar",
        "gestures.aar": "org/maplibre/gl/maplibre-android-gestures/0.0.4/maplibre-android-gestures-0.0.4.aar",
        "android-all.jar": "org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar",
        "compiler.jar": kotlin("kotlin-compiler-embeddable"),
        "stdlib.jar": kotlin("kotlin-stdlib"),
        "script-runtime.jar": kotlin("kotlin-script-runtime"),
        "reflect.jar": kotlin("kotlin-reflect", "1.6.10"),
        "daemon.jar": kotlin("kotlin-daemon-embeddable"),
        "coroutines.jar": "org/jetbrains/kotlinx/kotlinx-coroutines-core-jvm/1.8.0/kotlinx-coroutines-core-jvm-1.8.0.jar",
        "annotations.jar": "org/jetbrains/annotations/24.1.0/annotations-24.1.0.jar",
        "gson.jar": "com/google/code/gson/gson/2.11.0/gson-2.11.0.jar",
    }
    def fetch(item):
        name, url = item
        path = cache / name
        if path.exists():
            with ZipFile(path):
                return
        temp = path.with_suffix(path.suffix + ".partial")
        try:
            with urlopen(MAVEN + url, timeout=90) as response, temp.open("wb") as out:
                shutil.copyfileobj(response, out)
            with ZipFile(temp):
                pass
            temp.replace(path)
        finally:
            temp.unlink(missing_ok=True)
    with ThreadPoolExecutor(max_workers=4) as workers:
        list(workers.map(fetch, files.items()))
    for name in ["maplibre", "gestures"]:
        with ZipFile(cache / (f"{artifact}-{sdk}.aar" if name == "maplibre" else "gestures.aar")) as archive:
            (cache / f"{name}.jar").write_bytes(archive.read("classes.jar"))
    import os
    def cp(names):
        return os.pathsep.join(str(cache / name) for name in names.split())
    output = cache / "native-smoke.jar"
    output.unlink(missing_ok=True)
    subprocess.run(["java", "-cp",
        cp("compiler.jar stdlib.jar script-runtime.jar reflect.jar daemon.jar coroutines.jar annotations.jar"),
        "org.jetbrains.kotlin.cli.jvm.K2JVMCompiler", "-no-stdlib", "-no-reflect", "-jvm-target", "1.8",
        "-cp", cp("android-all.jar stdlib.jar maplibre.jar gestures.jar geojson.jar annotations.jar gson.jar"),
        "-d", str(output), str(ANDROID / "NativeMap.kt"), str(ANDROID / "NativeMapHost.kt"), str(ANDROID / "NativeMapCommands.kt"), str(ANDROID / "NativeMapExtensions.kt"), str(ANDROID / "DirectMapArguments.kt")], check=True)
    with ZipFile(output) as jar:
        assert "uts/sdk/modules/maplibreMap/NativeMap.class" in jar.namelist()
        assert "uts/sdk/modules/maplibreMap/NativeMapHost.class" in jar.namelist()
    print(f"Compiled Android NativeMap against MapLibre {artifact}:{sdk} successfully.")

if __name__ == "__main__":
    main()
