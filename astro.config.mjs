import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const LARGEUR_MAX = 2400;

// Réduit les images trop grandes dans le site publié. Les originaux restent intacts dans public/.
const allegerImages = {
  name: 'alleger-images',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const racine = join(fileURLToPath(dir), 'assets');
      for (const f of await readdir(racine, { recursive: true })) {
        if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
        const chemin = join(racine, f);
        const source = await readFile(chemin);
        const { width } = await sharp(source).metadata();
        if (width <= LARGEUR_MAX) continue;
        const sortie = await sharp(source).rotate().resize({ width: LARGEUR_MAX }).toBuffer();
        await writeFile(chemin, sortie);
        logger.info(`${f} : ${Math.round(source.length / 1024)} Ko → ${Math.round(sortie.length / 1024)} Ko`);
      }
    },
  },
};

export default defineConfig({
  site: 'https://mathprnt.github.io',
  build: { format: 'file' }, // garde les adresses en .html
  compressHTML: false,
  integrations: [allegerImages],
});
