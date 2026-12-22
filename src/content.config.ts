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

const fiche = (nom: string, schema: z.ZodObject<any>) =>
  defineCollection({
    loader: glob({ pattern: `${nom}.yml`, base: './src/content/accueil', generateId: () => 'fiche' }),
    schema,
  });
const liste = <T extends z.ZodTypeAny>(element: T) =>
  z.array(element).nullish().transform((l) => l ?? []);
const afficher = z.boolean().nullish().transform((a) => a ?? true);

export const collections = {
  accueilProjets: fiche('projets', z.object({ titre: z.string(), vedette: facultatif, autres: liste(z.string()) })),
  accueilServices: fiche('services', z.object({
    titre: z.string(),
    accroche: facultatif,
    note: facultatif,
    services: liste(z.object({ titre: z.string(), afficher, icone: facultatif, description: facultatif, inclus: liste(z.string()) })),
  })),
  accueilBio: fiche('bio', z.object({ titre: z.string(), accroche: facultatif, texte: facultatif })),
  accueilCertifications: fiche('certifications', z.object({
    titre: z.string(),
    certifications: liste(z.object({ titre: z.string(), afficher, organisme: facultatif, description: facultatif, image: facultatif, image_description: facultatif })),
  })),
  accueilContact: fiche('contact', z.object({
    bouton: z.string(),
    titre: z.string(),
    introduction: facultatif,
    types: liste(z.string()),
    note: facultatif,
    succes_titre: z.string(),
    succes_texte: facultatif,
    courriel: facultatif,
  })),
  accueilOutils: fiche('outils', z.object({
    titre: z.string(),
    outils: liste(z.object({ nom: z.string(), afficher, icone: facultatif })),
  })),
  projets: defineCollection({
    loader: charger('projets'),
    schema: z.object({
      ...commun,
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
