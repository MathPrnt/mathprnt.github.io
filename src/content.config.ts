import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const facultatif = z.string().nullish();

const sections = z
  .array(
    z.discriminatedUnion('type', [
      z.object({ type: z.literal('texte'), titre: facultatif, contenu: z.string().nullish().transform((c) => c ?? '') }),
      z.object({
        type: z.literal('medias'),
        presentation: z.enum(['grille', 'carrousel']).default('grille'),
        orientation: z.enum(['paysage', 'portrait']).default('paysage'),
        elements: z.array(z.object({ fichier: z.string(), description: facultatif })),
      }),
      z.object({ type: z.literal('citation'), texte: z.string() }),
    ])
  )
  .nullish()
  .transform((s) => s ?? []);

const commun = {
  titre: z.string(),
  publie: z.boolean().default(false),
  image: facultatif,
  image_description: facultatif,
  etiquettes: z.array(z.string()).nullish(),
  introduction: facultatif,
  sections,
};

const charger = (dossier: string) =>
  glob({
    pattern: '*.md',
    base: `./src/content/${dossier}`,
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  });

export const collections = {
  projets: defineCollection({
    loader: charger('projets'),
    schema: z.object({
      ...commun,
      ordre: z.number().nullish(),
      vedette: z.boolean().default(false),
      carte: z.object({ titre: facultatif, surtitre: facultatif, description: facultatif }).nullish(),
      client: facultatif,
      role: facultatif,
    }),
  }),
  articles: defineCollection({
    loader: charger('articles'),
    schema: z.object({ ...commun, date: z.coerce.date(), resume: facultatif }),
  }),
};
