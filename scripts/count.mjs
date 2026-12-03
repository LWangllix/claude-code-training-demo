import { readFileSync } from 'node:fs';

const [from, to, timeZone = 'UTC'] = process.argv.slice(2);
const inspections = JSON.parse(readFileSync(new URL('../data/inspections.json', import.meta.url), 'utf8'));
const day = new Intl.DateTimeFormat('sv-SE', { timeZone });
const inPeriod = inspections.filter(({ inspectedAt }) => {
  const date = day.format(new Date(inspectedAt));
  return date >= from && date <= to;
});
console.log(inPeriod.length);
