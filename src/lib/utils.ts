import { getCollection } from 'astro:content';

export async function projetsDe(univers: 'dev' | 'jeu') {
  const all = await getCollection('projets', (p) => p.data.univers === univers && !p.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const mois = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });

export function periode(debut: Date, fin?: Date) {
  if (fin && mois.format(fin) === mois.format(debut)) return mois.format(debut);
  return `${mois.format(debut)} → ${fin ? mois.format(fin) : "aujourd'hui"}`;
}
