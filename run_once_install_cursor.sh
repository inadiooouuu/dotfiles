#!/usr/bin/env bash
set -euo pipefail

THEME="Bibata-Modern-Ice"
URL="https://github.com/ful1e5/Bibata_Cursor/releases/latest/download/${THEME}.tar.xz"
LOCAL_ICONS="${XDG_DATA_HOME:-$HOME/.local/share}/icons"
HOME_ICONS="$HOME/.icons"

mkdir -p "$LOCAL_ICONS" "$HOME_ICONS"

if [ ! -d "$LOCAL_ICONS/$THEME" ]; then
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' EXIT
  curl -fsSL "$URL" -o "$tmp/${THEME}.tar.xz"
  tar -xf "$tmp/${THEME}.tar.xz" -C "$LOCAL_ICONS"
fi

if [ ! -e "$HOME_ICONS/$THEME" ]; then
  ln -s "$LOCAL_ICONS/$THEME" "$HOME_ICONS/$THEME"
fi

if command -v gsettings >/dev/null; then
  gsettings set org.gnome.desktop.interface cursor-theme "$THEME" || true
  gsettings set org.gnome.desktop.interface cursor-size 24 || true
fi
