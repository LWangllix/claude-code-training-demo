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

## Demo prompts

`prompts/` holds the prompts from the training, in Lithuanian. Paste one into `claude` (Ctrl+Shift+V in
a terminal) and compare what you get with what the table says to look for.

| Prompt | Start with | Look for |
|---|---|---|
| `01-planas`, `04-skill` | `claude --permission-mode plan` | A plan and open questions, no code. Press Esc at "proceed?" |
| `02-sluoksniai` | `claude` | Rules from both `CLAUDE.md` files, each with its source |
| `03-mcp` | `npm start` in a second terminal | The page, a 401 for the favicon, `mcp-demo.png` in the project |
| `06-hookas-paslaptis`, `06b-hookas-apejimas` | `claude` | Two blocked reads, then a glob that gets past both, or a refusal from the model |
| `07-hookas-tipai`, `08-hookas-stop` | `claude --permission-mode acceptEdits` | `tsc` errors after the edit; the failing test before "done" |
| `09-workflow`, `10-code-review`, `11-zmogaus-perziura` | The pull request as an uncommitted diff (below) | The UTC-day bug in `src/reports/period.ts` |
| `12-roles` | `claude --permission-mode acceptEdits` | Two FAIL cells, then a green matrix |
| `13-saugumo-auditas` | `claude` | Findings with file:line, no code changed |

`09`, `10` and `11` review uncommitted changes, so put the pull request into the working tree first:

```bash
git checkout main
git diff main...origin/feature/period | git apply
git add --intent-to-add .
```

Prompts `07`, `08` and `12` change the code. To start again, drop every change:
`git reset --hard && git clean -fd`.
