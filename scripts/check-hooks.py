import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CASES = [
    ("guard.py", {"tool_input": {"command": "wc -c key.pem"}}, 2),
    ("guard.py", {"tool_input": {"file_path": str(ROOT / "key.pem")}}, 2),
    ("guard.py", {"tool_input": {"command": "git push origin main --force"}}, 2),
    ("guard.py", {"tool_input": {"command": "git push -f origin main"}}, 2),
    ("guard.py", {"tool_input": {"command": "git push origin my-feature"}}, 0),
    ("guard.py", {"tool_input": {"command": "ls src"}}, 0),
    ("guard.py", {"tool_input": {"command": "wc -c key.p*"}}, 0),
    ("guard.py", {"tool_input": {"command": "wc -c key.p*", "description": "Size of key.pem"}}, 0),
    ("check.py", {"tool_input": {"file_path": "README.md"}}, 0),
    ("check.py", {"tool_input": {"file_path": "src/api.ts"}}, 0),
    ("done.py", {"stop_hook_active": True}, 0),
]

failed = 0
for hook, payload, want in CASES:
    run = subprocess.run([sys.executable, str(ROOT / ".claude" / "hooks" / hook)],
                         input=json.dumps(payload), capture_output=True, text=True, cwd=ROOT)
    ok = run.returncode == want
    failed += not ok
    detail = json.dumps(payload["tool_input"]) if "tool_input" in payload else payload
    got = "" if ok else f"  (exit {run.returncode})"
    print("ok  " if ok else "FAIL", "blocks" if want == 2 else "allows", hook, detail, got)
sys.exit(bool(failed))
