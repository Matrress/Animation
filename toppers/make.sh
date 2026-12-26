#!/usr/bin/env bash
# The whole build of the three toppers: television, Classic View, Look Inside and Certificates (certificates/apply.py), then the name button, the long alt texts and the way home, always last.
# Usage: toppers/make.sh <preview folder>   -> toppers/release/<product id>.desc.html, <key>-tv-<hash>.js, and a local preview of each
set -euo pipefail; cd "$(dirname "$0")/.."; PREV=${1:?preview folder}
node toppers/build-toppers.mjs; python3 toppers/tools/inside.py
rm -rf toppers/release; mkdir -p toppers/release
for p in bio-support:647618428 bio-support-dual:644988233 partners-topper:830537767; do K=${p%%:*}; ID=${p##*:}
  node toppers/standard/build-standard.mjs $K
  python3 certificates/apply.py $ID toppers/standard/dist/$K-description.html toppers/dist/$K/$K-tv-*.js toppers/release/$K >/dev/null
  python3 -I name-button/apply.py $K toppers/release/$K/$K-tv-*.js toppers/release/$K/$ID.desc.html toppers/release/$K/n   # the name as the way back
  python3 -I alt-texts/apply.py $K toppers/release/$K/n/$K.desc.html toppers/release/$K/a.html   # the long alt texts
  python3 -I way-home/apply.py $K toppers/release/$K/n/$K-tv-*.js toppers/release/$K/a.html toppers/release/$K/w   # a way back over every panel
  mv toppers/release/$K/w/$K-tv-*.js toppers/release/; mv toppers/release/$K/w/$K.desc.html toppers/release/$ID.desc.html; rm -r toppers/release/$K
  TV=$(ls toppers/release/$K-tv-*.js) STD_DESC=toppers/release/$ID.desc.html node toppers/preview/build-preview.mjs $K "$PREV"
  cp look-inside/dist/media/*.webp "$PREV/$K/"; done
( cd toppers/release && sha256sum * )
