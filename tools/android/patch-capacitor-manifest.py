from pathlib import Path
import re
import sys

manifest = Path(sys.argv[1] if len(sys.argv) > 1 else "android/app/src/main/AndroidManifest.xml")
if not manifest.is_file():
    raise SystemExit(f"AndroidManifest.xml não encontrado: {manifest}")

source = manifest.read_text(encoding="utf-8")
activity_matches = [
    match for match in re.finditer(r"<activity\b[^>]*>", source, flags=re.DOTALL)
    if "MainActivity" in match.group(0)
]
if len(activity_matches) != 1:
    raise SystemExit(f"Esperava uma activity MainActivity; encontrei {len(activity_matches)}.")

match = activity_matches[0]
tag = match.group(0)
if re.search(r'android:screenOrientation="[^"]+"', tag):
    tag = re.sub(r'android:screenOrientation="[^"]+"', 'android:screenOrientation="landscape"', tag)
else:
    tag = tag[:-1] + ' android:screenOrientation="landscape">'

config_match = re.search(r'android:configChanges="([^"]+)"', tag)
if config_match:
    values = config_match.group(1).split("|")
    for required in ("orientation", "screenSize"):
        if required not in values:
            values.append(required)
    tag = tag[:config_match.start(1)] + "|".join(values) + tag[config_match.end(1):]

updated = source[:match.start()] + tag + source[match.end():]
if 'android:screenOrientation="landscape"' not in updated:
    raise SystemExit("Falha ao fixar a orientação paisagem.")
manifest.write_text(updated, encoding="utf-8")
print(f"Orientação paisagem aplicada em {manifest}.")
