import json, subprocess, sys

if json.load(sys.stdin)["stop_hook_active"]:
    sys.exit(0)
run = subprocess.run(["npm", "test"],
                     capture_output=True, text=True)
if run.returncode != 0:
    out = run.stdout + run.stderr
    print(out[-2000:], file=sys.stderr)
    sys.exit(2)
