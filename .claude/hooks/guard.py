import json, re, sys

BLOCKED = r"\.env\b|\.pem\b|push.* (-f|--force)\b"
call = json.dumps(json.load(sys.stdin)["tool_input"])

if re.search(BLOCKED, call):
    print("Blocked. Ask a human.", file=sys.stderr)
    sys.exit(2)
