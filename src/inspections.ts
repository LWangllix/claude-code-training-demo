import { readFileSync } from 'node:fs';
import type { User } from './users.ts';

export interface Inspection {
  id: string;
  inspectedAt: string;
  inspector: string;
  violations: number;
}

export const PAGE_SIZE = 20;

const DATA = new URL('../data/inspections.json', import.meta.url);

export const loadInspections = (): Inspection[] => JSON.parse(readFileSync(DATA, 'utf8')) as Inspection[];

export const visibleTo = (user: User, inspections: Inspection[]): Inspection[] =>
  user.role === 'admin' ? inspections : inspections.filter((inspection) => inspection.inspector === user.name);

export const paginate = (inspections: Inspection[], page: number): Inspection[] =>
  inspections.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
