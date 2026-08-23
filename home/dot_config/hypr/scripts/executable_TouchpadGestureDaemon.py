#!/usr/bin/env python3
import subprocess
import re
import time
import sys

# Touchpad Gesture Daemon for Hyprland
# Instant real-time triggering on 3-finger and 4-finger swipe movements

SWIPE_THRESHOLD = 20.0  # accumulative pixels for swipe trigger
DEBOUNCE_SEC = 0.25    # 250ms debounce between workspace switches

def run_scroll(direction):
    try:
        subprocess.run(["python3", "/home/inadio/.config/hypr/scripts/SmartWorkspaceScroll.py", direction], check=False)
    except Exception:
        pass

def main():
    proc = subprocess.Popen(
        ["libinput", "debug-events"],
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        text=True,
        bufsize=1
    )

    last_trigger = 0
    dx_sum = 0
    dy_sum = 0
    is_swiping = False

    for line in proc.stdout:
        line = line.strip()
        if "GESTURE_SWIPE_BEGIN" in line:
            dx_sum = 0
            dy_sum = 0
            is_swiping = True

        elif "GESTURE_SWIPE_UPDATE" in line and is_swiping:
            match = re.search(r'/\s*([-\d\.]+)/\s*([-\d\.]+)', line)
            if match:
                try:
                    dx_sum += float(match.group(1))
                    dy_sum += float(match.group(2))
                except ValueError:
                    continue

                now = time.time()
                if now - last_trigger >= DEBOUNCE_SEC:
                    if abs(dx_sum) >= SWIPE_THRESHOLD or abs(dy_sum) >= SWIPE_THRESHOLD:
                        if abs(dx_sum) >= abs(dy_sum):
                            if dx_sum > SWIPE_THRESHOLD:
                                run_scroll("next")
                                last_trigger = now
                                dx_sum = 0
                                dy_sum = 0
                            elif dx_sum < -SWIPE_THRESHOLD:
                                run_scroll("prev")
                                last_trigger = now
                                dx_sum = 0
                                dy_sum = 0
                        else:
                            if dy_sum > SWIPE_THRESHOLD:
                                run_scroll("next")
                                last_trigger = now
                                dx_sum = 0
                                dy_sum = 0
                            elif dy_sum < -SWIPE_THRESHOLD:
                                run_scroll("prev")
                                last_trigger = now
                                dx_sum = 0
                                dy_sum = 0

        elif "GESTURE_SWIPE_END" in line:
            is_swiping = False
            dx_sum = 0
            dy_sum = 0

if __name__ == "__main__":
    main()
