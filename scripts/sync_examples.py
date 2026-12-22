from pathlib import Path
from shutil import copytree, rmtree

ROOT = Path(__file__).resolve().parent.parent
for host in ["classic", "x"]:
    src = ROOT / "uni_modules/maplibre-map"
    dst = ROOT / "examples" / host / "uni_modules/maplibre-map"
    if dst.exists():
        # only touches the generated copy of the plugin
        rmtree(dst)
    copytree(src, dst)
    print(f"Synced {host}")
