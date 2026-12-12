import { getCollection } from 'astro:content';

type Triable = { data: { pinned?: boolean; date?: Date; debut?: Date } };

// Épinglés d'abord, puis du plus récent au plus ancien
export function triEpingles<T extends Triable>(items: T[]) {
  const quand = (i: T) => (i.data.date ?? i.data.debut ?? new Date(0)).getTime();
  return items.sort((a, b) => Number(!!b.data.pinned) - Number(!!a.data.pinned) || quand(b) - quand(a));
}

export async function projetsDe(univers: 'dev' | 'jeu') {
  return triEpingles(await getCollection('projets', (p) => p.data.univers === univers && !p.data.draft));
}

const mois = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });

export function periode(debut: Date, fin?: Date) {
  if (fin && mois.format(fin) === mois.format(debut)) return mois.format(debut);
  return `${mois.format(debut)} → ${fin ? mois.format(fin) : "aujourd'hui"}`;
}

// Événement : mois de début, et mois de fin s'il est différent
export function dateEvenement(debut: Date, fin?: Date) {
  return fin && mois.format(fin) !== mois.format(debut) ? `${mois.format(debut)} → ${mois.format(fin)}` : mois.format(debut);
}
