#!/bin/bash
# Checks the repo before you commit or release. CI runs the same script.
# Needs bash, python3, node, git and unzip. Exits non-zero on the first failed group.
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
FAIL=0
fail() { echo "FAIL: $*"; FAIL=1; }
ok() { echo "ok:   $*"; }

for dir in skills/*/; do
  name=$(basename "$dir")
  [ -f "$dir/SKILL.md" ] || { fail "$name has no SKILL.md"; continue; }

  # 1. Frontmatter name matches the folder; description fits the 1024 limit.
  fm_name=$(sed -n 's/^name: //p' "$dir/SKILL.md" | head -1)
  [ "$fm_name" = "$name" ] && ok "$name: frontmatter name" || fail "$name: frontmatter name is '$fm_name'"
  len=$(python3 -I -c "import re,sys;print(len(re.search(r'^description: (.*)\$',open(sys.argv[1]).read(),re.M).group(1)))" "$dir/SKILL.md")
  [ "$len" -le 1024 ] && ok "$name: description is $len characters" || fail "$name: description is $len characters (limit 1024)"

  # 2. VERSION is semver and has a CHANGELOG heading.
  ver=$(tr -d '[:space:]' < "$dir/VERSION" 2>/dev/null || true)
  [[ "$ver" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] && ok "$name: VERSION $ver" || fail "$name: VERSION '$ver' is not semver"
  grep -q "^## $ver\$" "$dir/CHANGELOG.md" && ok "$name: CHANGELOG has $ver" || fail "$name: CHANGELOG.md has no '## $ver' heading"
  top=$(grep -m1 '^## ' "$dir/CHANGELOG.md" | sed 's/^## //')
  [ "$top" = "$ver" ] && ok "$name: newest CHANGELOG entry is $ver" || fail "$name: newest CHANGELOG entry is '$top', VERSION is $ver"
done

# 3. INSTALL.txt names the current zip and the current version.
bvp=$(tr -d '[:space:]' < skills/branded-video-pipeline/VERSION)
grep -q "branded-video-pipeline-v$bvp.zip" skills/branded-video-pipeline/INSTALL.txt && ok "INSTALL.txt names v$bvp zip" || fail "INSTALL.txt does not name branded-video-pipeline-v$bvp.zip (run package.sh)"
grep -q "version $bvp" skills/branded-video-pipeline/INSTALL.txt && ok "INSTALL.txt header says $bvp" || fail "INSTALL.txt header does not say version $bvp"

# 3b. downloads/ holds the current build of each skill.
zv=$(unzip -p downloads/zen-deck.skill zen-deck/VERSION 2>/dev/null | tr -d '[:space:]')
bv=$(unzip -p downloads/branded-video-pipeline.zip branded-video-pipeline/VERSION 2>/dev/null | tr -d '[:space:]')
[ "$zv" = "$(tr -d '[:space:]' < skills/zen-deck/VERSION)" ] && ok "downloads/zen-deck.skill is $zv" || fail "downloads/zen-deck.skill is '$zv'; run package-all.sh"
[ "$bv" = "$bvp" ] && ok "downloads/branded-video-pipeline.zip is $bv" || fail "downloads/branded-video-pipeline.zip is '$bv'; run package-all.sh"

# 4. Script syntax.
while IFS= read -r f; do bash -n "$f" && ok "bash -n $f" || fail "bash syntax: $f"; done < <(find skills -name '*.sh')
while IFS= read -r f; do node --check "$f" >/dev/null 2>&1 && ok "node --check $f" || fail "node syntax: $f"; done < <(find skills \( -name '*.js' -o -name '*.mjs' \))
while IFS= read -r f; do python3 -I -c "import ast,sys;ast.parse(open(sys.argv[1]).read())" "$f" && ok "python parse $f" || fail "python syntax: $f"; done < <(find skills -name '*.py')
while IFS= read -r f; do python3 -I -c "import json,sys;json.load(open(sys.argv[1]))" "$f" && ok "json $f" || fail "invalid JSON: $f"; done < <(find skills -name '*.json')

# 5. Nothing private or brand-specific in the skills.
# The built-in pattern catches keys, tokens, home paths and Gmail addresses.
# Put your own patterns (a name, an employer, a client), one regex per line,
# in scripts/.private-patterns. Git ignores that file, so it never goes public.
PATTERN='/Users/[a-z]|@gmail\.com|sk-[A-Za-z0-9]{20}|ghp_[A-Za-z0-9]{20}|gho_[A-Za-z0-9]{20}|AIza[0-9A-Za-z_-]{20}'
if [ -f scripts/.private-patterns ]; then
  extra=$(grep -vE '^\s*(#|$)' scripts/.private-patterns | paste -sd'|' -)
  [ -n "$extra" ] && PATTERN="$PATTERN|$extra"
fi
hits=$(grep -rIniE "$PATTERN" skills || true)
[ -z "$hits" ] && ok "no private or brand-specific strings in skills/" || { echo "$hits" | head -20; fail "private or brand-specific strings found in skills/"; }

# 6. Licence files exist at the root and inside each skill, so every package carries one.
for dir in skills/*/; do [ -f "$dir/LICENSE" ] && ok "$dir has LICENSE" || fail "$dir has no LICENSE"; done
[ -f LICENSE ] && [ -f LICENSE-CC-BY-4.0.txt ] && ok "licence files present" || fail "licence files missing"

# 7. The generated guide and services list are current.
# Build-style-gallery.py rewrites guide.html and services.md from their sources.
if git rev-parse --git-dir >/dev/null 2>&1; then
  python3 -I skills/branded-video-pipeline/references/build-style-gallery.py >/dev/null 2>&1 || fail "build-style-gallery.py failed"
  if git diff --quiet -- skills/branded-video-pipeline/guide.html skills/branded-video-pipeline/references/services.md; then ok "guide.html and services.md match their sources"; else fail "guide.html or services.md is stale; run build-style-gallery.py and commit"; fi
fi

[ "$FAIL" = 0 ] && echo "All checks passed." || { echo "Some checks failed."; exit 1; }
