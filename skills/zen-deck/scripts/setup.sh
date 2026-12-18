#!/bin/bash
# Prepare a deck folder: node dependencies, then a check of the theme's fonts.
# PowerPoint on macOS cannot use variable fonts beyond their default instance,
# so a heading in a variable Google Font silently falls back to Calibri unless
# a static instance of each weight is installed. With --install-fonts, missing
# weights are created with fontTools (and the family fetched from Google Fonts
# when it is not installed at all). Without it, missing fonts are reported.
# Usage: setup.sh <deck-dir> [theme.json] [--install-fonts]
#   theme.json defaults to <deck-dir>/theme.json, then <deck-dir>/../theme.json,
#   then the skill's themes/default.json
set -e
SKILL=$(cd "$(dirname "$0")/.." && pwd)
DIR=${1:-deck}
THEME=""
INSTALL=""
for a in "${@:2}"; do
  case "$a" in
    --install-fonts) INSTALL="--install" ;;
    *) THEME="$a" ;;
  esac
done
mkdir -p "$DIR/img"
[ -z "$THEME" ] && for c in "$DIR/theme.json" "$DIR/../theme.json" "$SKILL/themes/default.json"; do
  [ -f "$c" ] && THEME="$c" && break
done
THEME=$(cd "$(dirname "$THEME")" && pwd)/$(basename "$THEME")

cd "$DIR"
[ -f package.json ] || npm init -y >/dev/null
if ! node -e "require('pptxgenjs');require('sharp');require('jszip');require('react-icons/ri');require('react-dom/server')" 2>/dev/null; then
  npm i --silent pptxgenjs sharp jszip react react-dom react-icons
fi
echo "node deps ready in $DIR"
echo "theme: $THEME"

if [ -n "$INSTALL" ] && ! python3 -c "import fontTools" 2>/dev/null; then
  pip3 install --quiet fonttools 2>/dev/null || pip3 install --quiet --break-system-packages fonttools
fi
python3 "$SKILL/scripts/fonts.py" "$THEME" $INSTALL
