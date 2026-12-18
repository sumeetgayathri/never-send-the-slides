#!/bin/bash
# Packages this skill as ~/Downloads/zen-deck.skill (a zip with the zen-deck folder at its root).
# Release steps: bump VERSION, add a CHANGELOG.md entry, run this, commit, tag zen-deck-v<VERSION>, push both.
set -euo pipefail
cd "$(dirname "$0")"
DESC_LEN=$(python3 -c "import re;print(len(re.search(r'^description: (.*)\$',open('SKILL.md').read(),re.M).group(1)))")
[ "$DESC_LEN" -le 1024 ] || { echo "SKILL.md description is $DESC_LEN characters; the limit is 1024." >&2; exit 1; }
cd ..
OUT=~/Downloads/zen-deck.skill
rm -f "$OUT"
zip -rq -X "$OUT" zen-deck -x '*/.git/*' '*/.DS_Store' '*/__pycache__/*' '*.pyc' '*/node_modules/*'
unzip -tq "$OUT"
echo "Packaged $OUT"
