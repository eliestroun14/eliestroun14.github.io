import { getCollection } from 'astro:content';
import { t, type Lang } from './i18n';

type Triable = { data: { pinned?: boolean; date?: Date; debut?: Date } };

// Épinglés d'abord, puis du plus récent au plus ancien
export function triEpingles<T extends Triable>(items: T[]) {
  const quand = (i: T) => (i.data.date ?? i.data.debut ?? new Date(0)).getTime();
  return items.sort((a, b) => Number(!!b.data.pinned) - Number(!!a.data.pinned) || quand(b) - quand(a));
}

export async function projetsDe(univers: 'dev' | 'jeu') {
  return triEpingles(await getCollection('projets', (p) => p.data.univers === univers && !p.data.draft));
}

const mois = { fr: new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }), en: new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }) };

export function periode(debut: Date, fin?: Date, lang: Lang = 'fr') {
  const f = mois[lang].format;
  if (fin && f(fin) === f(debut)) return f(debut);
  return `${f(debut)} → ${fin ? f(fin) : t(lang, "aujourd'hui")}`;
}

// Événement : mois de début, et mois de fin s'il est différent
export function dateEvenement(debut: Date, fin?: Date, lang: Lang = 'fr') {
  const f = mois[lang].format;
  return fin && f(fin) !== f(debut) ? `${f(debut)} → ${f(fin)}` : f(debut);
}
