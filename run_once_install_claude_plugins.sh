#!/usr/bin/env bash
set -euo pipefail

command -v claude >/dev/null || exit 0
SETTINGS="${HOME}/.claude/settings.json"
[ -f "$SETTINGS" ] || exit 0

python3 - "$SETTINGS" <<'PY' | while IFS=$'\t' read -r kind val; do
import json, os, sys

with open(sys.argv[1]) as f:
    cfg = json.load(f)

for _, m in cfg.get("extraKnownMarketplaces", {}).items():
    src = m.get("source", {})
    t = src.get("source")
    if t == "github" and src.get("repo"):
        print(f"mkt\t{src['repo']}")
    elif t == "git" and src.get("url"):
        print(f"mkt\t{src['url']}")
    elif t == "directory" and src.get("path") and os.path.isdir(src["path"]):
        print(f"mkt\t{src['path']}")

for plugin, enabled in cfg.get("enabledPlugins", {}).items():
    if enabled:
        print(f"plg\t{plugin}")
PY
  case "$kind" in
    mkt) claude plugin marketplace add "$val" || true ;;
    plg) claude plugin install "$val" || true ;;
  esac
done
