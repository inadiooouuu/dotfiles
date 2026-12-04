#!/usr/bin/env bash
set -euo pipefail

DMS_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/dms"
LOCKFILE="$DMS_DIR/plugins.lock.json"
LYRIC_DIR="$DMS_DIR/plugins/lyricRomanizer"
PKGS=(cutlet fugashi unidic-lite pypinyin korean-romanizer unidecode)

if command -v dms >/dev/null && [ -f "$LOCKFILE" ]; then
  dms plugins restore "$LOCKFILE"
fi

if [ -d "$LYRIC_DIR" ] && [ ! -d "$LYRIC_DIR/.venv" ]; then
  if command -v uv >/dev/null; then
    uv venv "$LYRIC_DIR/.venv"
    uv pip install --python "$LYRIC_DIR/.venv/bin/python" "${PKGS[@]}"
  else
    python3 -m venv "$LYRIC_DIR/.venv"
    "$LYRIC_DIR/.venv/bin/pip" install "${PKGS[@]}"
  fi
fi
