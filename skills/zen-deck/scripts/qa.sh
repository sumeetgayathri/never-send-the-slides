#!/bin/bash
# Validate a deck, then render it to slide images and 2x2 contact sheets.
# Prefers Microsoft PowerPoint (true fonts, real rendering) on macOS and falls
# back to LibreOffice. --movie also exports an MP4 so you can watch the Morphs.
# Usage: qa.sh deck.pptx <out-dir> [--movie]
set -e
DECK=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
OUT=${2:-qa}
mkdir -p "$OUT"; OUT=$(cd "$OUT" && pwd)
rm -f "$OUT"/s-*.jpg "$OUT"/sheet-*.jpg

if [ -d "/Applications/Microsoft PowerPoint.app" ]; then
  # PowerPoint is sandboxed: work inside its container
  BOX="$HOME/Library/Containers/com.microsoft.Powerpoint/Data/Documents/zen-qa"
  mkdir -p "$BOX"; cp "$DECK" "$BOX/deck.pptx"; rm -f "$BOX/deck.pdf" "$BOX/deck.mp4"
  osascript -e "tell application \"Microsoft PowerPoint\"
    open POSIX file \"$BOX/deck.pptx\"
    delay 3
    save active presentation in POSIX file \"$BOX/deck.pdf\" as save as PDF
    close active presentation saving no
  end tell" >/dev/null
  cp "$BOX/deck.pdf" "$OUT/deck.pdf"
  if [ "$3" = "--movie" ]; then
    osascript -e "tell application \"Microsoft PowerPoint\"
      open POSIX file \"$BOX/deck.pptx\"
      delay 3
      save active presentation in POSIX file \"$BOX/deck.mp4\" as save as movie
    end tell" >/dev/null
    prev=-1
    for i in $(seq 1 240); do
      sz=$(stat -f %z "$BOX/deck.mp4" 2>/dev/null || echo 0)
      [ "$sz" -gt 0 ] && [ "$sz" = "$prev" ] && break
      prev=$sz; sleep 5
    done
    sleep 5
    osascript -e 'tell application "Microsoft PowerPoint" to close every presentation saving no' >/dev/null 2>&1 || true
    cp "$BOX/deck.mp4" "$OUT/deck.mp4"
    echo "movie: $OUT/deck.mp4"
  fi
  pdffonts "$OUT/deck.pdf" | awk 'NR>2{print $1}' | sed 's/.*+//' | sort -u | tr '\n' ' ' | sed 's/^/fonts used: /'; echo
else
  soffice --headless --convert-to pdf --outdir "$OUT" "$DECK" >/dev/null
  mv "$OUT/$(basename "${DECK%.*}").pdf" "$OUT/deck.pdf"
  echo "rendered with LibreOffice: fonts and Morph are approximate"
fi

# Schema check with the pptx skill's validator, wherever it is installed
VALIDATE=$(find "$HOME/.claude/skills" -path "*pptx/scripts/office/validate.py" 2>/dev/null | head -1)
if [ -n "$VALIDATE" ]; then
  python3 "$VALIDATE" "$DECK" 2>&1 | tail -3
fi

pdftoppm -jpeg -r 96 "$OUT/deck.pdf" "$OUT/s"
# 2x2 sheets at 960x540 per slide: big enough to judge small text
ffmpeg -loglevel error -y -pattern_type glob -i "$OUT/s-*.jpg" -vf "scale=960:540,tile=2x2:color=white" "$OUT/sheet-%d.jpg"
ls "$OUT"/sheet-*.jpg
