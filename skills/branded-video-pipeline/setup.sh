#!/bin/bash
# Set up branded-video-pipeline and the skills and tools it works with.
#
#   bash setup.sh                     ask about each missing piece (run it in Terminal after unzipping)
#   bash setup.sh --check             print what's installed, one line per piece; changes nothing
#   bash setup.sh --install a,b,c     install those pieces without asking (spaces work too: a b c) ("recommended" = agents,hyperframes,earshot)
#
# Pieces: agents, hyperframes, earshot, montage, reanimate, argo, playwright, devtools, firecrawl;
# remotion installs only when named (it needs a paid company licence, so it is never offered).
# VoiceStudio and Google Drive can't be installed from here; it says how.
# It writes ~/.claude/branded-video-pipeline-setup.json, so the skill knows the offer has been made.
set -uo pipefail

SKILL_DIR="$(cd "$(dirname "$0")" && pwd)"
VERSION=$(tr -d '[:space:]' < "$SKILL_DIR/VERSION")
SKILLS=~/.claude/skills
EARSHOT_HOME="${EARSHOT_HOME_DIR:-$HOME/.earshot}"
STATE=~/.claude/branded-video-pipeline-setup.json
INSTALLED=(); DECLINED=(); FAILED=(); BLOCKED=(); NEEDS=""

# id | recommended (1) or optional (0) | size and time | why
PIECES=(
  "agents|1|a few KB, seconds|The pipeline's helper agents: each job runs on the model it needs, so builds cost less"
  "hyperframes|1|about 20 MB, a minute|HyperFrames, the default build framework, with media-use, captions and the talking-head tools"
  "earshot|1|about 2.5 GB, 5 to 10 minutes|Lets Claude measure and check the sound it can't hear, and gives films sound effects (installs real-sound too)"
  "remotion|-|about 5 MB, a minute|Remotion skills: only on request, as Remotion needs a paid company licence (not offered)"
  "montage|0|under 1 MB, seconds|Cuts long edits of existing footage (photos, clips, recaps)"
  "reanimate|0|about 250 MB, 2 minutes|Measures a reference video's motion and checks a scene against it, for styles built from a reference"
  "argo|0|about 30 MB, a minute|Records a real, running web app as footage for product scenes"
  "playwright|0|about 150 MB on first use|Playwright MCP: screenshots and timeline scrubbing in Studio"
  "devtools|0|small|Chrome DevTools MCP: console errors and performance traces for heavy scenes"
  "firecrawl|0|small|Firecrawl MCP: research a named topic and pull source articles cleanly"
)

field() { echo "$1" | cut -d'|' -f"$2"; }
has_mcp() { command -v claude >/dev/null && claude mcp get "$1" >/dev/null 2>&1; }

status() {
  case "$1" in
    agents)  # ok only when every installed agent matches this version's copy, so an upgrade refreshes them
      local a n=0 same=0
      for a in "$SKILL_DIR"/agents/*.md; do n=$((n+1)); cmp -s "$a" ~/.claude/agents/"$(basename "$a")" && same=$((same+1)); done
      [ $same -eq $n ] && echo ok || { [ $same -eq 0 ] && echo missing || echo stale; } ;;
    hyperframes) [ -f $SKILLS/hyperframes/SKILL.md ] && [ -f $SKILLS/media-use/SKILL.md ] && echo ok || echo missing ;;
    earshot)
      local n=0
      [ -f $SKILLS/earshot/SKILL.md ] && n=$((n+1))
      [ -x "$EARSHOT_HOME/.venv/bin/earshot" ] && n=$((n+1))
      has_mcp earshot && n=$((n+1))
      [ $n -eq 3 ] && echo ok || { [ $n -eq 0 ] && echo missing || echo partial; } ;;
    remotion) [ -f $SKILLS/remotion-best-practices/SKILL.md ] && echo ok || echo missing ;;
    montage) [ -f $SKILLS/montage/SKILL.md ] && echo ok || echo missing ;;
    reanimate) [ -f $SKILLS/reanimate/SKILL.md ] && command -v bun >/dev/null && echo ok || { [ -f $SKILLS/reanimate/SKILL.md ] && echo partial || echo missing; } ;;
    argo) command -v argo >/dev/null && echo ok || echo missing ;;
    playwright) has_mcp playwright && echo ok || echo missing ;;
    devtools) has_mcp chrome-devtools && echo ok || echo missing ;;
    firecrawl) has_mcp firecrawl && echo ok || echo missing ;;
  esac
}

# Node.js and git are needed to install anything but the agents, so without them the agents still go in
# and the rest is recorded as blocked. FFmpeg is needed to build videos, not to install, so it only warns.
prereqs() {
  command -v node >/dev/null && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ] || { echo "  needs Node.js 20 or newer (https://nodejs.org)"; NEEDS+="Node.js 20+, "; }
  command -v git >/dev/null || { echo "  needs git (Mac: xcode-select --install)"; NEEDS+="git, "; }
  NEEDS=${NEEDS%, }
  command -v ffmpeg >/dev/null || echo "  FFmpeg is missing: install it before the first video (Mac: brew install ffmpeg)"
  command -v claude >/dev/null || echo "  the claude command isn't on PATH, so MCP servers can't be added from here"
  [ -n "$NEEDS" ] && echo "  Until those are installed, only the agents can be installed; the rest is noted as blocked. Run this again afterwards."
  return 0
}

install_earshot() {
  command -v uv >/dev/null || command -v python3 >/dev/null || { echo "  earshot needs Python 3.10 or newer, or uv (brew install uv)"; return 1; }
  npx -y skills add Leonxlnx/earshot -g -a claude-code -y >/dev/null || return 1
  if [ ! -d "$EARSHOT_HOME/.git" ]; then git clone -q https://github.com/Leonxlnx/earshot "$EARSHOT_HOME" || return 1; fi
  cd "$EARSHOT_HOME" || return 1
  if [ ! -x .venv/bin/python ]; then
    # torch's wheels trail new Python releases, so pin 3.12 when uv can fetch it
    if command -v uv >/dev/null; then uv venv -q --python 3.12 .venv || return 1
    else python3 -m venv .venv || return 1; fi
  fi
  local PIP=(.venv/bin/python -m pip install -q)
  command -v uv >/dev/null && PIP=(uv pip install -q --python .venv/bin/python)
  "${PIP[@]}" torch --index-url https://download.pytorch.org/whl/cpu || return 1
  "${PIP[@]}" -e ".[mcp,llm]" || return 1
  echo "  downloading earshot's two listening models (about 1.1 GB)…"
  .venv/bin/python -m earshot doctor --fetch >/dev/null || return 1
  if command -v claude >/dev/null && ! has_mcp earshot; then
    claude mcp add earshot --scope user -e EARSHOT_THREADS=3 -- "$EARSHOT_HOME/.venv/bin/python" -m earshot mcp >/dev/null || return 1
  fi
  cd - >/dev/null
}

install_piece() {
  case "$1" in
    agents) mkdir -p ~/.claude/agents && cp "$SKILL_DIR"/agents/*.md ~/.claude/agents/ ;;
    hyperframes) npx -y skills add heygen-com/hyperframes -g -a claude-code -y --skill '*' >/dev/null ;;
    earshot) install_earshot ;;
    remotion) npx -y skills add remotion-dev/skills -g -a claude-code -y --skill '*' >/dev/null ;;
    montage) npx -y skills add Robinnnnn/skills -g -a claude-code -y --skill montage >/dev/null ;;
    reanimate) npx -y skills add NiazMorshed2007/reanimate -g -a claude-code -y >/dev/null \
      && { command -v bun >/dev/null || npm i -g --no-fund --no-audit --allow-scripts=bun bun >/dev/null; } \
      && bash $SKILLS/reanimate/scripts/setup.sh >/dev/null ;;
    argo) { command -v claude >/dev/null && claude plugin marketplace add shreyaskarnik/argo >/dev/null 2>&1; claude plugin install argo-guide@argo-video >/dev/null 2>&1; true; } \
      && npm i -g --no-fund --no-audit @argo-video/cli >/dev/null ;;
    playwright) claude mcp add playwright --scope user -- npx @playwright/mcp@latest >/dev/null ;;
    devtools) claude mcp add chrome-devtools --scope user -- npx chrome-devtools-mcp@latest >/dev/null ;;
    firecrawl) claude mcp add firecrawl --scope user -- npx -y firecrawl-mcp >/dev/null ;;
    *) echo "  unknown piece: $1"; return 1 ;;
  esac
}

run_install() {
  if [ "$1" != agents ] && [ -n "$NEEDS" ]; then BLOCKED+=("$1"); echo "$1: skipped, needs $NEEDS"; return; fi
  echo "Installing $1…"
  if install_piece "$1"; then INSTALLED+=("$1"); echo "  done"; else FAILED+=("$1"); echo "  failed: ask Claude to \"finish the branded-video-pipeline setup\""; fi
}

manual_notes() {
  cat <<'EOF'

Three more things that can't be installed from here:
  - Google Drive connector, for the storyboard Docs and the review Sheet: claude.ai, Settings,
    Connectors, Google Drive. Without it you get local Word and Excel files.
  - VoiceStudio, a free voiceover app on your own computer (Apple Silicon Mac, Windows or Linux;
    about 10 GB). Ask Claude: "Install VoiceStudio for me."
EOF
}

write_state() {
  mkdir -p "$(dirname "$STATE")"
  local j; j() { local IFS=,; local out=""; for x in "$@"; do out+="\"$x\","; done; echo "[${out%,}]"; }
  printf '{"version": "%s", "date": "%s", "installed": %s, "declined": %s, "failed": %s, "blocked": %s, "needs": "%s"}\n' \
    "$VERSION" "$(date +%Y-%m-%d)" "$(j ${INSTALLED[@]+"${INSTALLED[@]}"})" "$(j ${DECLINED[@]+"${DECLINED[@]}"})" "$(j ${FAILED[@]+"${FAILED[@]}"})" \
    "$(j ${BLOCKED[@]+"${BLOCKED[@]}"})" "$NEEDS" > "$STATE"
}

case "${1:-}" in
  --check)
    for p in "${PIECES[@]}"; do
      id=$(field "$p" 1); case "$(field "$p" 2)" in 1) rec=recommended ;; -) rec="on request" ;; *) rec=optional ;; esac
      printf '%s\t%s\t%s\t%s\t%s\n' "$id" "$(status "$id")" "$rec" "$(field "$p" 3)" "$(field "$p" 4)"
    done
    [ -f "$STATE" ] && echo "offered: $(cat "$STATE")" || echo "offered: never"
    exit 0 ;;
  --install)
    prereqs
    shift; ids="$*"; ids=$(echo "${ids// /,}" | tr -s ,)   # accept "a,b,c", "a b c" or "a, b"
    [ "$ids" = recommended ] && ids=agents,hyperframes,earshot
    IFS=, read -ra want <<< "$ids"
    for id in "${want[@]}"; do [ "$(status "$id")" = ok ] && echo "$id: already installed" || run_install "$id"; done
    write_state
    echo "Restart Claude Code, or run /reload-skills and /reload-plugins, so the new skills, agents and MCP servers load."
    [ ${#FAILED[@]} -eq 0 ] && [ ${#BLOCKED[@]} -eq 0 ] ;;
  "")
    echo "branded-video-pipeline $VERSION setup"
    echo "Checks what the pipeline works with and offers what's missing. Press Return to accept the [default]."
    echo
    prereqs
    for p in "${PIECES[@]}"; do
      id=$(field "$p" 1); st=$(status "$id")
      [ "$st" = ok ] && { echo "✓ $id"; continue; }
      rec=$(field "$p" 2)
      [ "$rec" = - ] && continue
      if [ "$id" != agents ] && [ -n "$NEEDS" ]; then BLOCKED+=("$id"); continue; fi
      hint=$([ "$rec" = 1 ] && echo "[Y/n]" || echo "[y/N]")
      echo; echo "$id ($st): $(field "$p" 4)"; echo "  $(field "$p" 3)"
      read -r -p "  Install it? $hint " ans
      ans=${ans:-$([ "$rec" = 1 ] && echo y || echo n)}
      case "$ans" in [Yy]*) run_install "$id" ;; *) DECLINED+=("$id") ;; esac
    done
    manual_notes
    write_state
    [ ${#BLOCKED[@]} -gt 0 ] && echo && echo "Skipped until you install $NEEDS: ${BLOCKED[*]}"
    echo; echo "Restart Claude Code, or run /reload-skills and /reload-plugins, so the new skills, agents and MCP servers load. Run this again any time to add what you skipped." ;;
  *) sed -n 2,10p "$0"; exit 1 ;;
esac
