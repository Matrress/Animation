#!/usr/bin/env bash
# The bridge on every product, from finished pages. Usage: bridge/make.sh <folder with the pages as they are live: id.html, id.json and their televisions> <preview folder>
#   -> bridge/release/<id>.desc.html and televisions (nothing is published), and a local preview of each. The six pillows start from pillows/release.
set -euo pipefail; cd "$(dirname "$0")/.."; LIVE=${1:?folder}; PREV=${2:?folder}; ONLY=${3:-}
[ -n "$ONLY" ] || { rm -rf bridge/release; }; mkdir -p bridge/release "$PREV"
for ID in 831592302 775209252 644897086 775209253 644846882 644710849 830495507 876311857 647618428 644988233 830537767 645573429 645868022 670336274 670249293 670336950 670344884 670346291; do
  [ -z "$ONLY" ] || [[ " $ONLY " == *" $ID "* ]] || continue
  D=pillows/release/$ID.desc.html; DIR=pillows/release; [ -f "$D" ] || { D=$LIVE/$ID.html; DIR=$LIVE; }
  if [ $ID = 775209252 ] && ! grep -q '#EFFFEC' "$D"; then C=$(mktemp -d); python3 botanic-dual-plush/colours/apply.py "$D" $LIVE/botanic-dual-plush-tv-*.js "$C"; D=$C/$ID.html; DIR=$C; fi   # the owner's colours first
  N=$(grep -oE 'data-ddtv-tv="[^" ]+' "$D" | head -1 | cut -d'"' -f2 || true); O=$(mktemp -d)
  python3 bridge/apply.py $ID "$D" "$([ -n "$N" ] && echo "$DIR/$N" || echo -)" "$O"
  if [ $DIR = pillows/release ]; then python3 pillows/tools/case.py "$O" $ID; else python3 custom/apply.py "$O" $ID; fi   # last: a pillow with or without a case; every mattress and topper is Custom Made
  T=$(mktemp); cat "$O"/*-tv-*.js "$O"/*-assist-*.js > "$T" 2>/dev/null || true; python3 -I bridge/preview.py "$LIVE/$ID.json" "$O/$ID.desc.html" "$T" "$PREV/$ID" bridge/media pillows/release/media; rm "$T"
  mv "$O"/* bridge/release/; rm -r "$O"; done
