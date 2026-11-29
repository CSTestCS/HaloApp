#!/bin/sh
# Rebuild all Blender-made armor models into web/models (requires Blender 4.2 and
# `npm install` in web/ for gltf-transform). Raw exports are meshopt-compressed.
set -e
BLENDER=${BLENDER:-/root/blender/blender-4.2.3-linux-x64/blender}
HERE=$(cd "$(dirname "$0")" && pwd)
RAW="$HERE/.raw"
OUT="$HERE/../web/models"
mkdir -p "$RAW" "$OUT"
# legacy recipe helmets first, then the reference-measured builds replace the ones they cover
"$BLENDER" -b --factory-startup -P "$HERE/helmets.py" -- "$RAW" all
"$BLENDER" -b --factory-startup -P "$HERE/refexport.py" -- "$RAW" all
cd "$HERE/../web"
for f in "$RAW"/*.glb; do
  npx gltf-transform meshopt "$f" "$OUT/$(basename "$f")" >/dev/null
done
ls -la "$OUT"
