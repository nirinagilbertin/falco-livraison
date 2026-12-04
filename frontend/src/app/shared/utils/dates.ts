import { Periode } from '../../core/models/statistique.model';

const pad = (n: number) => String(n).padStart(2, '0');

/** Date locale au format AAAA-MM-JJ. */
export const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Les n derniers jours, aujourd'hui compris. */
export function derniersJours(n: number): Periode {
  const au = new Date();
  const du = new Date();
  du.setDate(au.getDate() - (n - 1));
  return { du: iso(du), au: iso(au) };
}

/** 2026-11-05 → 05/11 */
export const jourCourt = (s: string) => `${s.slice(8, 10)}/${s.slice(5, 7)}`;

/** 2026-11-05 → 05/11/2026 */
export const dateFr = (s: string) => `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;