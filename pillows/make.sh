#!/usr/bin/env bash
# The whole build of the six pillows: television, Classic View, Look Inside and Certificates (certificates/apply.py), then the name button, the way home and the published name (tools/finish.py), always last.
# Usage: pillows/make.sh <preview folder>   -> pillows/release/<product id>.desc.html, pillow-tv-<hash>.js, media/, and a local preview of each
set -euo pipefail; cd "$(dirname "$0")/.."; PREV=${1:?preview folder}
node pillows/build-pillows.mjs
rm -rf pillows/release; mkdir -p pillows/release/media
for p in classic:645868022 bio:670336274 thin:670249293 king:670336950 super-king:670344884 baby:670346291; do K=${p%%:*}; ID=${p##*:}; T=$(mktemp -d)
  node pillows/standard/build-standard.mjs $K
  python3 certificates/apply.py $ID pillows/standard/dist/$K-description.html pillows/dist/$K/pillow-tv-*.js $T >/dev/null
  python3 pillows/tools/finish.py $K $ID $T pillows/release; rm -r $T
  cp pillows/dist/$K/media/pillow-* pillows/release/media/
  TV=pillows/release/$(node -p "require('./pillows/release/$K.json').tv") STD_DESC=pillows/release/$ID.desc.html node pillows/preview/build-preview.mjs $K "$PREV"; done
cp pillows/source/inside/*.webp pillows/release/media/; ls pillows/release/media | wc -l
