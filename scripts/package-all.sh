#!/bin/bash
# Builds the install packages for every skill and copies them into dist/.
#   branded-video-pipeline-v<VERSION>.zip   (and its INSTALL.txt)
#   zen-deck.skill
# Each skill's own package.sh does the work and writes to ~/Downloads first.
# The branded-video-pipeline script also rewrites INSTALL.txt and guide.html,
# so run `git status` afterwards and commit anything it changed before you tag.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$ROOT/dist"
bash "$ROOT/skills/branded-video-pipeline/package.sh"
bash "$ROOT/skills/zen-deck/package.sh"
BVP=$(tr -d '[:space:]' < "$ROOT/skills/branded-video-pipeline/VERSION")
cp ~/Downloads/branded-video-pipeline-v$BVP.zip ~/Downloads/branded-video-pipeline-v$BVP-INSTALL.txt ~/Downloads/zen-deck.skill "$ROOT/dist/"
echo "Packages are in $ROOT/dist:"
ls -1 "$ROOT/dist"
