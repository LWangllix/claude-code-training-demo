# Claude Code training demo: inspections API

A small Node + TypeScript API for practising work with an AI coding agent. The data is synthetic and
there are no runtime dependencies.

The project deliberately contains a few bugs and one access-control hole. Finding them is part of the
exercise, so they are not listed here. `key.pem` is a 21-byte placeholder for the hook demo, not a key.

## Start

Needs Node 22.18 or later, Python 3 (for the hooks) and [Claude Code](https://code.claude.com/docs/en/setup).

```bash
git clone https://github.com/LWangllix/claude-code-training-demo.git
cd claude-code-training-demo
npm ci
npm test
claude
```

`npm start` serves http://localhost:4100. The user comes from the `x-user` header: `ona` and `jonas`
are inspectors, `vadove` is the admin.

```bash
curl -H 'x-user: ona' localhost:4100/inspections
```

## What is inside

| Path | What it shows |
|---|---|
| `CLAUDE.md`, `src/reports/CLAUDE.md` | Project rules, and rules that load only when the agent works in one folder |
| `.claude/settings.json` | Permissions and three hooks |
| `.claude/hooks/` | `guard.py` blocks secrets, `check.py` type-checks after each edit, `done.py` runs the tests before "done" |
| `.claude/skills/new-endpoint/` | A skill: the steps for adding or changing an endpoint |
| `.claude/agents/` | Two subagents: a security reviewer and a refuter |
| `.claude/workflows/review-diff.js` | A workflow: three reviewers in parallel, then a skeptic for each finding |
| `.mcp.json` | The Playwright browser MCP server |
| `scripts/role-matrix.mjs` | Calls every route as every role and compares with `scripts/roles.expected.json` |
| `scripts/check-hooks.py` | Tests for the hooks |

## Exercises

1. Branch `feature/period` (pull request #1) adds a date filter. Check it out and ask the agent
   "What can break from this change?", then run `/code-review`. Are the tests enough?
2. Run `node scripts/role-matrix.mjs`. Let the agent explain the red cell and fix it until the matrix is green.
3. Add a rule to `CLAUDE.md` for a mistake the agent made, and check that the next session follows it.
4. Write a hook of your own, and add a case for it to `scripts/check-hooks.py`.
