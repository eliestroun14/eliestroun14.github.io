import { markdownToHtml } from 'satteri';

// Le français est à la racine du site, l'anglais sous /en.
export type Lang = 'fr' | 'en';
export const chemins = [{ params: { lang: undefined } }, { params: { lang: 'en' } }];
export const langDe = (param?: string): Lang => (param === 'en' ? 'en' : 'fr');
export const url = (lang: Lang, chemin: string) => (lang === 'en' ? `/en${chemin}` : chemin);

// Textes fixes du site (et tags courants) : la clé est le texte français.
// Un texte absent de la liste reste en français.
const en: Record<string, string> = {
  Jeux: 'Games',
  Événements: 'Events',
  Parcours: 'Background',
  'Navigation principale': 'Main navigation',
  'Défiler ↓': 'Scroll ↓',
  'Jeux vidéo': 'Video games',
  projets: 'projects',
  'À la une': 'Featured',
  Épinglé: 'Pinned',
  'Voir le projet': 'See the project',
  'À propos': 'About',
  Expériences: 'Experience',
  Études: 'Education',
  Univers: 'Universe',
  Projets: 'Projects',
  'Projets cyber, HPC, crypto et web.': 'Cyber, HPC, crypto and web projects.',
  'Projets jeux vidéo.': 'Video game projects.',
  'Gameplay / Moteurs / Game jams': 'Gameplay / Engines / Game jams',
  'Voir →': 'Live →',
  'Hors des cours': 'Beyond the classroom',
  'Hackathons, game jams, salons et engagements associatifs.': 'Hackathons, game jams, trade shows and student associations.',
  Salons: 'Trade shows',
  Ateliers: 'Workshops',
  Engagements: 'Commitments',
  Associations: 'Student associations',
  'En savoir plus': 'Learn more',
  Chronologie: 'Timeline',
  événements: 'events',
  'Projet :': 'Project:',
  Lien: 'Link',
  "aujourd'hui": 'present',
  // Types d'événements
  salon: 'trade show',
  atelier: 'workshop',
  // Lieux et tags
  'En ligne': 'Online',
  'Shenzhen, Chine': 'Shenzhen, China',
  Cybersécurité: 'Cybersecurity',
  Multijoueur: 'Multiplayer',
  systèmes: 'systems',
  réseau: 'networking',
  multijoueur: 'multiplayer',
  rendu: 'rendering',
  procédural: 'procedural',
  ia: 'ai',
  'projet de fin d\'études': 'final-year project',
  'en cours': 'in progress',
  // Curseur
  Jouer: 'Play',
  Ouvrir: 'Open',
  Voir: 'View',
  'Traduire automatiquement les passages en français': 'Translate the remaining French text',
};
export const t = (lang: Lang, fr: string) => (lang === 'en' ? (en[fr] ?? fr) : fr);

// Champ de contenu traduit : `titre_en` en anglais s'il existe, sinon le texte français.
type Donnees = Record<string, unknown>;
export const tr = (lang: Lang, data: Donnees, champ: string) =>
  ((lang === 'en' && data[`${champ}_en`]) || data[champ]) as string;
// 'fr' quand la page est en anglais mais que le champ n'a pas de traduction : on le signale
// au navigateur (attribut lang) pour qu'il puisse le traduire lui-même.
export const enFrancais = (lang: Lang, data: Donnees, champ: string) =>
  lang === 'en' && data[champ] && !data[`${champ}_en`] ? 'fr' : undefined;

export const markdown = (texte: string) => markdownToHtml(texte).html;
