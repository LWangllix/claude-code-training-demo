import { vilniusDay } from '../dates.ts';
import type { Inspection } from '../inspections.ts';

export const summaryPage = (inspections: Inspection[]): string => {
  const withViolations = inspections.filter((inspection) => inspection.violations > 0).length;
  const last = inspections.at(-1);
  return `<!doctype html>
<html lang="lt">
<head><meta charset="utf-8"><title>Patikrinimų suvestinė</title></head>
<body>
<h1>Patikrinimų suvestinė</h1>
<p>Patikrinimų: <b id="total">${inspections.length}</b></p>
<p>Su pažeidimais: <b id="violations">${withViolations}</b></p>
<p>Paskutinis patikrinimas: <b id="last">${last ? vilniusDay(last.inspectedAt) : '-'}</b></p>
</body>
</html>
`;
};
