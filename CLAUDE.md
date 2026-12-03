# Inspections API

Node 22 + TypeScript, no framework. `npm start` serves http://localhost:4100.
The user comes from the `x-user` header: `ona` and `jonas` are inspectors, `vadove` is the admin.

## Rules
- Answer the user in Lithuanian. Code, identifiers and comments stay in English.
- Run `npm test` and `npm run typecheck` before saying done.
- An inspector sees only their own inspections, the admin sees all. Adding or changing an endpoint: use the new-endpoint skill.
- Never read .env or *.pem. Ask a human.
- No new dependencies without asking.
- Files in data/ do not change.
- Imports use the .ts extension.
