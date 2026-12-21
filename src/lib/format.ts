import { join } from 'node:path';
import { marked } from 'marked';
import sharp from 'sharp';

export const formaterDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('fr-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const estVideo = (f: string) => /\.(mov|mp4|webm|m4v)$/i.test(f);

/** Dimensions réelles, pour éviter que la page saute au chargement. */
export async function dimensions(fichier: string) {
  try {
    const { width, height } = await sharp(join(process.cwd(), 'public', fichier)).metadata();
    return { width, height };
  } catch {
    throw new Error(`Image introuvable : ${fichier}`);
  }
}

/** Sépare les sous-titres (###) du texte, comme dans la maquette. */
export function decouper(md: string) {
  const morceaux: { sousTitre?: string; html?: string }[] = [];
  let tampon: any[] = [];
  const vider = () => {
    if (tampon.some((t) => t.type !== 'space')) morceaux.push({ html: marked.parser(tampon) });
    tampon = [];
  };
  for (const t of marked.lexer(md)) {
    if (t.type === 'heading') {
      vider();
      morceaux.push({ sousTitre: marked.parseInline((t as any).text) as string });
    } else tampon.push(t);
  }
  vider();
  return morceaux;
}
