#!/bin/bash
# Packages this skill: rebuilds guide.html, then writes ~/Downloads/branded-video-pipeline-v<VERSION>.zip.
# Release steps: bump VERSION, add a CHANGELOG.md entry, run this, commit, tag branded-video-pipeline-v<VERSION>, push both.
set -euo pipefail
cd "$(dirname "$0")"
VERSION=$(tr -d '[:space:]' < VERSION)
DESC_LEN=$(python3 -c "import re;print(len(re.search(r'^description: (.*)\$',open('SKILL.md').read(),re.M).group(1)))")
[ "$DESC_LEN" -le 1024 ] || { echo "SKILL.md description is $DESC_LEN characters; the limit is 1024." >&2; exit 1; }
sed -i '' -E "s/branded-video-pipeline-v[0-9]+\.[0-9]+\.[0-9]+/branded-video-pipeline-v$VERSION/g" INSTALL.txt
sed -i '' -E "s/^(BRANDED VIDEO PIPELINE, version )[0-9]+\.[0-9]+\.[0-9]+/\1$VERSION/" INSTALL.txt
python3 references/build-style-gallery.py
cd ..
OUT=~/Downloads/branded-video-pipeline-v$VERSION.zip
rm -f "$OUT"
zip -rq -X "$OUT" branded-video-pipeline -x 'branded-video-pipeline/.git/*' '*/.DS_Store' '*/__pycache__/*' '*.pyc'
unzip -tq "$OUT"
cp branded-video-pipeline/INSTALL.txt ~/Downloads/branded-video-pipeline-v$VERSION-INSTALL.txt
echo "Packaged $OUT"
