#!/usr/bin/env python3
import sys
import json
import subprocess

def get_focused_monitor_info():
    try:
        monitors_out = subprocess.check_output(["hyprctl", "monitors", "-j"], text=True)
        monitors = json.loads(monitors_out)
        
        focused_monitor = None
        for m in monitors:
            if m.get("focused", False):
                focused_monitor = m
                break
        if not focused_monitor and monitors:
            focused_monitor = monitors[0]
            
        monitor_name = focused_monitor["name"]
        active_ws_id = focused_monitor["activeWorkspace"]["id"]
        
        # Determine assigned workspace range per monitor
        if monitor_name == "eDP-1":
            assigned_range = [1, 2, 3, 4, 5]
        else:
            assigned_range = [6, 7, 8, 9, 10]
            
        return active_ws_id, assigned_range
    except Exception:
        return 1, [1, 2, 3, 4, 5]

def main():
    if len(sys.argv) < 2:
        sys.exit(0)
        
    direction = sys.argv[1]  # "next" or "prev"
    active_id, valid_list = get_focused_monitor_info()
    
    if active_id not in valid_list:
        target = valid_list[0]
    else:
        idx = valid_list.index(active_id)
        if direction == "next":
            if idx < len(valid_list) - 1:
                target = valid_list[idx + 1]
            else:
                target = valid_list[idx]  # Lock at max workspace for current monitor
        elif direction == "prev":
            if idx > 0:
                target = valid_list[idx - 1]
            else:
                target = valid_list[0]  # Lock at min workspace for current monitor
        else:
            target = active_id
            
    subprocess.run(["hyprctl", "dispatch", "workspace", str(target)], check=False)

if __name__ == "__main__":
    main()
