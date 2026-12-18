#!/bin/bash
# Export a Keynote document's slides as images and 2x2 contact sheets, and
# optionally a QuickTime movie so you can watch Magic Move and the builds.
# Exports only; the document is not modified.
# Usage: qa.sh "<Document.key>" <out-dir> [--movie]
set -e
DOC=$1; OUT=${2:-qa}
[ -n "$DOC" ] || { echo 'usage: qa.sh "<Document.key>" <out-dir> [--movie]' >&2; exit 1; }
mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd)
rm -rf "$OUT/slides"; rm -f "$OUT"/sheet-*.jpg; mkdir -p "$OUT/slides"
osascript -e "tell application \"Keynote\" to export document \"$DOC\" to POSIX file \"$OUT/slides\" as slide images with properties {image format:JPEG, compression factor:0.85}" >/dev/null
N=$(find "$OUT/slides" -name '*.jp*g' | wc -l | tr -d ' ')
echo "exported $N slide images to $OUT/slides"
# 2x2 sheets at 960x540 per slide: big enough to judge small text
find "$OUT/slides" -name '*.jp*g' | sort | awk '{printf "file '\''%s'\''\n", $0}' > "$OUT/slides/list.txt"
ffmpeg -loglevel error -y -f concat -safe 0 -i "$OUT/slides/list.txt" -vf "scale=960:540,tile=2x2:color=white" -fps_mode passthrough "$OUT/sheet-%d.jpg" 2>/dev/null \
  || ffmpeg -loglevel error -y -f concat -safe 0 -i "$OUT/slides/list.txt" -vf "scale=960:540,tile=2x2:color=white" "$OUT/sheet-%d.jpg"
rm -f "$OUT/slides/list.txt"
ls "$OUT"/sheet-*.jpg
if [ "$3" = "--movie" ]; then
  rm -f "$OUT/deck.m4v"
  osascript -e "tell application \"Keynote\" to export document \"$DOC\" to POSIX file \"$OUT/deck.m4v\" as QuickTime movie with properties {movie format:native size}" >/dev/null
  echo "movie: $OUT/deck.m4v"
fi
