#!/usr/bin/env bash
# claude-bootstrap: set up a project folder for Claude Code, then start building.
#
# Usage:  setup.sh [target_dir] [--force] [--no-start]
#         setup.sh --link        # install `claude-init` command into ~/.local/bin
#
#   target_dir   folder to set up (default: current folder; created if missing)
#   --force      overwrite skills / init-things files that already exist in the target
#   --no-start   don't launch `claude` at the end
#
# What it does (everything project-scoped, nothing global):
#   1. copies .claude/skills/*  -> <target>/.claude/skills/
#   2. merges plugin + marketplace entries into <target>/.claude/settings.json
#   3. installs those plugins with `claude plugin install --scope project`
#   4. copies init-things/      -> <target>/init-things/
#   5. runs `git init` if the target isn't a repo yet
#   6. launches `claude` in the target
set -euo pipefail

KIT="$(dirname "$(python3 -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "${BASH_SOURCE[0]}")")"
TARGET="$PWD"; FORCE=0; START=1

for arg in "$@"; do
  case "$arg" in
    --force)    FORCE=1 ;;
    --no-start) START=0 ;;
    --link)
      mkdir -p "$HOME/.local/bin"
      ln -sf "$KIT/setup.sh" "$HOME/.local/bin/claude-init"
      echo "Linked: claude-init -> $KIT/setup.sh"; exit 0 ;;
    -h|--help)  sed -n '2,19p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    -*)         echo "Unknown option: $arg" >&2; exit 1 ;;
    *)          TARGET="$arg" ;;
  esac
done

mkdir -p "$TARGET"
TARGET="$(cd "$TARGET" && pwd)"
[ "$TARGET" = "$KIT" ] && { echo "Refusing to set up the kit folder itself." >&2; exit 1; }
command -v claude >/dev/null || { echo "claude CLI not found on PATH." >&2; exit 1; }

RSYNC_MODE=(--ignore-existing); [ "$FORCE" = 1 ] && RSYNC_MODE=(--checksum)  # never empty: bash 3.2 + set -u
say() { printf '\033[1;36m==>\033[0m %s\n' "$*"; }

say "Setting up $TARGET"

# 1. Skills
mkdir -p "$TARGET/.claude/skills"
rsync -a "${RSYNC_MODE[@]}" --exclude .DS_Store "$KIT/.claude/skills/" "$TARGET/.claude/skills/"
say "Skills: $(ls "$TARGET/.claude/skills" | tr '\n' ' ')"

# 2. Merge settings (keeps whatever the target already has)
python3 - "$KIT/.claude/settings.json" "$TARGET/.claude/settings.json" <<'PY'
import json, os, sys
src, dst = sys.argv[1], sys.argv[2]
kit = json.load(open(src))
cur = json.load(open(dst)) if os.path.exists(dst) else {}
for key in ("enabledPlugins", "extraKnownMarketplaces"):
    cur.setdefault(key, {}).update(kit.get(key, {}))
json.dump(cur, open(dst, "w"), indent=2)
open(dst, "a").write("\n")
PY

# 3. Plugins (project scope)
cd "$TARGET"
python3 -c 'import json,sys; [print(v["source"]["repo"]) for v in json.load(open(sys.argv[1])).get("extraKnownMarketplaces",{}).values()]' \
  "$KIT/.claude/settings.json" | while read -r repo; do
  claude plugin marketplace add "$repo" --scope project >/dev/null 2>&1 || true
done
python3 -c 'import json,sys; [print(k) for k,v in json.load(open(sys.argv[1])).get("enabledPlugins",{}).items() if v]' \
  "$KIT/.claude/settings.json" | while read -r plugin; do
  if claude plugin install "$plugin" --scope project >/dev/null 2>&1; then
    say "Plugin: $plugin"
  else
    echo "  ! failed to install $plugin (run: claude plugin install $plugin --scope project)" >&2
  fi
done

# 4. init-things
if [ -n "$(ls -A "$KIT/init-things" 2>/dev/null | grep -v '^\.gitkeep$')" ]; then
  mkdir -p "$TARGET/init-things"
  rsync -a "${RSYNC_MODE[@]}" --exclude .gitkeep --exclude .DS_Store "$KIT/init-things/" "$TARGET/init-things/"
  say "Copied init-things/"
fi

# 5. git
if ! git -C "$TARGET" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git -C "$TARGET" init -q && say "git init"
fi

say "Done."
if [ "$START" = 1 ]; then exec claude; else echo "Run: cd \"$TARGET\" && claude"; fi
