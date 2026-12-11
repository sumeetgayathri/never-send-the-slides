#!/bin/bash
# Open guide.html at a section or a style, in the user's browser.
#
#   bash open-guide.sh                  the guide tab
#   bash open-guide.sh styles           the style gallery
#   bash open-guide.sh agents           how Claude builds it (also: spawn, services)
#   bash open-guide.sh costs            keeping costs low (also: habits)
#   bash open-guide.sh <style-id>       one style, such as kurzgesagt-flat-vector-with-depth
#
# `open file:///…/guide.html#id` loses the #id in some browsers (checked with Talon, November 2026), so this
# opens a one-line page that redirects to the guide with the id, which keeps it.
set -euo pipefail
GUIDE="$(cd "$(dirname "$0")/.." && pwd)/guide.html"
ID=$(printf '%s' "${1:-guide}" | tr -cd 'a-z0-9-')
URL=$(python3 -c 'import pathlib,sys; print(pathlib.Path(sys.argv[1]).as_uri() + "#" + sys.argv[2])' "$GUIDE" "$ID")
STUB="${TMPDIR:-/tmp}/branded-video-pipeline-open-guide.html"
printf '<!doctype html><meta charset="utf-8"><script>location.replace("%s")</script>\n' "$URL" > "$STUB"
if command -v open >/dev/null; then open "$STUB"; else xdg-open "$STUB" >/dev/null 2>&1 & fi
