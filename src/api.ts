import { loadInspections, paginate, visibleTo, type Inspection } from './inspections.ts';
import type { User } from './users.ts';

export interface Page {
  total: number;
  page: number;
  items: Inspection[];
}

export type Reply =
  | { status: 200; body: Page | Inspection }
  | { status: 400 | 401 | 404; body: { error: string } };

export const listInspections = (user: User, params: URLSearchParams): Reply => {
  const inspections = visibleTo(user, loadInspections());
  const page = Math.max(1, Number(params.get('page')) || 1);
  return { status: 200, body: { total: inspections.length, page, items: paginate(inspections, page) } };
};

export const getInspection = (user: User, id: string): Reply => {
  const inspection = loadInspections().find((candidate) => candidate.id === id);
  return inspection ? { status: 200, body: inspection } : { status: 404, body: { error: 'not found' } };
};
