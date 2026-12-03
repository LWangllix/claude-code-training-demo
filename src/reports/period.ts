import type { Inspection } from '../inspections.ts';

export interface Period {
  from: string | null;
  to: string | null;
}

const dayOf = (inspection: Inspection): string => inspection.inspectedAt.slice(0, 10);

export const isReversed = ({ from, to }: Period): boolean => Boolean(from && to && from > to);

export const inPeriod = (inspections: Inspection[], { from, to }: Period): Inspection[] =>
  inspections.filter((inspection) => (!from || dayOf(inspection) >= from) && (!to || dayOf(inspection) <= to));
