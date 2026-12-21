import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Lit les tokens dans les fichiers CSS du site : la documentation suit donc toujours le code. */
export function lireTokens(fichier: string) {
  const css = readFileSync(join(process.cwd(), 'public/styles', fichier), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const base = css.split('@media')[0];
  return [...base.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, nom, valeur]) => ({ nom, valeur: valeur.trim() }));
}
