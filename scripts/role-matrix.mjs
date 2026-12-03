import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const PORT = 4101;
const BASE = `http://localhost:${PORT}`;
const EXPECTED = JSON.parse(readFileSync(new URL('roles.expected.json', import.meta.url), 'utf8'));
const USERS = ['-', 'ona', 'jonas', 'vadove'];

const isUp = () => fetch(BASE).then(() => true, () => false);

const startServer = async () => {
  const server = spawn(process.execPath, ['src/main.ts'], {
    cwd: new URL('..', import.meta.url),
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'ignore',
  });
  for (let i = 0; i < 50 && !(await isUp()); i++) await sleep(100);
  return server;
};

const statusOf = async (path, user) => {
  const headers = user === '-' ? {} : { 'x-user': user };
  return (await fetch(BASE + path, { headers })).status;
};

const server = await startServer();
let failed = 0;
console.log(['path'.padEnd(22), ...USERS.map((user) => user.padEnd(15))].join(''));
for (const [path, want] of Object.entries(EXPECTED)) {
  const cells = [];
  for (const user of USERS) {
    const got = await statusOf(path, user);
    const ok = got === want[user];
    failed += ok ? 0 : 1;
    cells.push((ok ? `ok ${got}` : `FAIL ${got}≠${want[user]}`).padEnd(15));
  }
  console.log([path.padEnd(22), ...cells].join(''));
}
server.kill();
console.log(failed ? `\n${failed} cell(s) differ from roles.expected.json` : '\nall cells match');
process.exit(failed ? 1 : 0);
