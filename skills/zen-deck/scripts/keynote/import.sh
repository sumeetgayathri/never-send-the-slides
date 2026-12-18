#!/bin/bash
# Import a zen.js pptx into Keynote, save it as a .key and put Magic Move on
# every slide. Keynote turns Morph into Magic Move and keeps shape names.
# The pptx is opened under a unique temporary name so no other open document
# is ever touched. A pptx import occasionally fails; it is retried.
# Usage: import.sh <deck.pptx> <out.key> [magic-move-seconds]
# Prints the Keynote document name to use with notes.js, gui.js and qa.sh.
set -e
[ "$(uname)" = "Darwin" ] && [ -d /Applications/Keynote.app ] || { echo "Keynote on macOS is required" >&2; exit 1; }
[ $# -ge 2 ] || { echo "usage: import.sh <deck.pptx> <out.key> [seconds]" >&2; exit 1; }
SRC=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
mkdir -p "$(dirname "$2")"
OUT=$(cd "$(dirname "$2")" && pwd)/$(basename "$2")
case "$OUT" in *.key) ;; *) OUT="$OUT.key" ;; esac
DOC=$(basename "$OUT")
DUR=${3:-}
if [ -z "$DUR" ]; then
  SIDE="${SRC%.*}.keynote.json"
  DUR=$( [ -f "$SIDE" ] && node -e "console.log((require('$SIDE').morphMs||1100)/1000)" 2>/dev/null || echo 1.1)
fi

# Close an earlier import of the same file (ours); refuse if a different
# document with the same name is open
OPEN=$(osascript -e "tell application \"Keynote\"
  if not (exists document \"$DOC\") then return \"none\"
  set f to file of document \"$DOC\"
  if f is missing value then return \"other\"
  return POSIX path of (f as alias)
end tell" 2>/dev/null || echo none)
if [ "$OPEN" != "none" ]; then
  if [ "${OPEN%/}" = "$OUT" ]; then
    osascript -e "tell application \"Keynote\" to close document \"$DOC\" saving no"
  else
    echo "A different Keynote document named \"$DOC\" is open ($OPEN). Choose another output name." >&2; exit 1
  fi
fi

TMP=$(mktemp -d)
NAME="zenimport-$$-$(date +%s)"
cp "$SRC" "$TMP/$NAME.pptx"
names() { osascript -l JavaScript -e 'JSON.stringify(Application("System Events").processes["Keynote"].windows.name())' 2>/dev/null; }
# Wait for our window; dismiss an import-failure alert. 0 ok, 1 failed, 2 timeout
tryopen() {
  open -a Keynote "$TMP/$NAME.pptx"
  for i in $(seq 1 90); do
    sleep 2
    if osascript -e "tell application \"Keynote\" to exists document \"$NAME\"" 2>/dev/null | grep -q true; then
      W=$(names)
      echo "$W" | grep -q "\"$NAME" && return 0
      # Without Accessibility permission System Events sees no windows; the
      # document existing is then the best signal that the import finished
      if [ -z "$W" ] || [ "$W" = "[]" ]; then sleep 3; return 0; fi
    fi
    # The failure alert is a window with an empty title mentioning "imported"
    t=$(osascript -l JavaScript -e 'const p=Application("System Events").processes["Keynote"]; let r=""; for (const w of p.windows()) { try { if (w.name()==="" ) { const v=w.staticTexts.value().join(" "); if (/imported/.test(v)) { r=v; w.buttons["OK"].click(); break; } } } catch(e){} } r' 2>/dev/null)
    [ -n "$t" ] && { echo "import failed: $t" >&2; return 1; }
  done
  return 2
}
ok=
for attempt in 1 2 3; do
  if tryopen; then ok=1; break; fi
  echo "retrying import ($attempt)" >&2
  osascript -e "tell application \"Keynote\" to close (documents whose name is \"$NAME\") saving no" 2>/dev/null || true
  sleep 3
done
[ -n "$ok" ] || { rm -rf "$TMP"; echo "Keynote could not import $SRC" >&2; exit 1; }

osascript <<OSA
tell application "Keynote"
	save document "$NAME" in POSIX file "$OUT"
	set d to document "$DOC"
	set n to count slides of d
	repeat with i from 1 to n
		set transition properties of slide i of d to {transition effect:magic move, transition duration:$DUR}
	end repeat
	save d
end tell
OSA
rm -rf "$TMP"
N=$(osascript -e "tell application \"Keynote\" to count slides of document \"$DOC\"")
echo "imported $N slides into $OUT (Magic Move ${DUR}s)"
echo "document: $DOC"
