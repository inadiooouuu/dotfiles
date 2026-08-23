#!/usr/bin/env bash
# /* ---- 💫 https://github.com/JaKooLit 💫 ---- */  ##
# For manually starting xdg-desktop-portal-hyprland
# Modified: start all portals directly to fix graphical-session.target dependency issue

kill_quietly() {
  killall -q "$1" 2>/dev/null || true
}

sleep 1
kill_quietly xdg-desktop-portal-hyprland
kill_quietly xdg-desktop-portal-wlr
kill_quietly xdg-desktop-portal-gnome
kill_quietly xdg-desktop-portal
sleep 1

# Start hyprland-specific portal
for candidate in /usr/lib/xdg-desktop-portal-hyprland /usr/libexec/xdg-desktop-portal-hyprland; do
  [[ -x "$candidate" ]] && { "$candidate" & break; }
done

# Start GTK portal (needed for file pickers, mime handlers)
for candidate in /usr/lib/xdg-desktop-portal-gtk /usr/libexec/xdg-desktop-portal-gtk; do
  [[ -x "$candidate" ]] && { "$candidate" & break; }
done

sleep 2

# Start main xdg-desktop-portal directly (bypass broken graphical-session.target)
for candidate in /usr/lib/xdg-desktop-portal /usr/libexec/xdg-desktop-portal; do
  [[ -x "$candidate" ]] && { "$candidate" & break; }
done
