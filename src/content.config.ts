import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Les champs ici doivent rester alignés avec .pages.yml (l'interface d'édition).

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    univers: z.enum(['dev', 'jeu']),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    lien: z.string().optional(),
    repo: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: z.object({
    title: z.string(),
    entreprise: z.string(),
    lieu: z.string().optional(),
    debut: z.coerce.date(),
    fin: z.coerce.date().optional(),
  }),
});

const etudes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/etudes' }),
  schema: z.object({
    title: z.string(),
    ecole: z.string(),
    lieu: z.string().optional(),
    debut: z.coerce.date(),
    fin: z.coerce.date().optional(),
  }),
});

export const collections = { projets, experiences, etudes };
