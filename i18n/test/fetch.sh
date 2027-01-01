# <cache folder> <url> -> path of the cached copy (its headers beside it, .h)
d=$1; mkdir -p "$d"; f=$d/$(printf %s "$2" | sha256sum | cut -c1-32); [ -s "$f" ] || curl -sSL -A Mozilla/5.0 --max-time 30 -o "$f" -D "$f.h" "$2" 2>/dev/null; echo "$f"
