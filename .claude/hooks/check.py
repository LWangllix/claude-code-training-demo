import json, subprocess, sys

path = json.load(sys.stdin)["tool_input"]["file_path"]
if not path.endswith(".ts"):
    sys.exit(0)
run = subprocess.run(["npx", "--no", "tsc", "--noEmit"],
                     capture_output=True, text=True)
if run.returncode != 0:
    print(run.stdout[:2000], file=sys.stderr)
    sys.exit(2)
