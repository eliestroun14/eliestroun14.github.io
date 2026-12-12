import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Les champs ici doivent rester alignés avec .pages.yml (l'interface d'édition).
// Les champs `_en` sont les versions anglaises (facultatives : à défaut, le site affiche le français).

// L'éditeur peut enregistrer un champ vidé comme "" ou null : on le traite comme absent
// (sinon une date de fin vide deviendrait le 1er janvier 1970).
const vide = (v: unknown) => (v === '' || v === null ? undefined : v);
const texte = z.preprocess(vide, z.string().optional());
const date = z.preprocess(vide, z.coerce.date().optional());
const liste = z.preprocess(vide, z.array(z.string()).default([]));
const bool = z.preprocess(vide, z.boolean().default(false));

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    title: z.string(),
    title_en: texte,
    summary: z.string(),
    summary_en: texte,
    body_en: texte,
    univers: z.enum(['dev', 'jeu']),
    date: z.coerce.date(),
    tags: liste,
    cover: texte,
    galerie: liste,
    lien: texte,
    repo: texte,
    pinned: bool,
    draft: bool,
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: z.object({
    title: z.string(),
    title_en: texte,
    body_en: texte,
    entreprise: z.string(),
    lieu: texte,
    debut: z.coerce.date(),
    fin: date,
    images: liste,
    pinned: bool,
  }),
});

const etudes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/etudes' }),
  schema: z.object({
    title: z.string(),
    title_en: texte,
    body_en: texte,
    ecole: z.string(),
    lieu: texte,
    debut: z.coerce.date(),
    fin: date,
    images: liste,
  }),
});

const evenements = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/evenements' }),
  schema: z.object({
    title: z.string(),
    title_en: texte,
    body_en: texte,
    type: z.enum(['hackathon', 'ctf', 'game jam', 'salon', 'atelier', 'association']),
    date: z.coerce.date(),
    fin: date,
    lieu: texte,
    role: texte,
    role_en: texte,
    resultat: texte, // classement ou distinction, affiché en badge
    resultat_en: texte,
    projet: texte, // identifiant d'un projet du site (nom de son fichier sans .md)
    lien: texte,
    images: liste,
    pinned: bool,
  }),
});

export const collections = { projets, experiences, etudes, evenements };
