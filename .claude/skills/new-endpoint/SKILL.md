---
name: new-endpoint
description: Use when adding or changing an HTTP endpoint in this project. Covers the user check, who may see which inspection, and the role matrix that proves it.
---

# Adding or changing an endpoint

1. `main.ts` already answers 401 for an unknown user. Take the `User` it passes in.
2. An inspector reaches only inspections where `inspector` is their name; the admin reaches all.
   Another inspector's record answers 404, not 403, so its existence does not leak.
3. Add a row for every new path to `scripts/roles.expected.json`: each user and the status they must get.
4. Add a unit test for each role in `test/`.
5. Run `node scripts/role-matrix.mjs` and paste its table into your answer. A red cell means not done.
