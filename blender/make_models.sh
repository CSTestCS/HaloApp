#!/bin/sh
# Rebuild all Blender-made armor models into web/models (requires Blender 4.2 and
# `npm install` in web/ for gltf-transform). Raw exports are meshopt-compressed.
set -e
BLENDER=${BLENDER:-/root/blender/blender-4.2.3-linux-x64/blender}
HERE=$(cd "$(dirname "$0")" && pwd)
RAW="$HERE/.raw"
OUT="$HERE/../web/models"
mkdir -p "$RAW" "$OUT"
for script in helmets; do
  "$BLENDER" -b --factory-startup -P "$HERE/$script.py" -- "$RAW" all
done
cd "$HERE/../web"
for f in "$RAW"/*.glb; do
  npx gltf-transform meshopt "$f" "$OUT/$(basename "$f")" >/dev/null
done
ls -la "$OUT"
