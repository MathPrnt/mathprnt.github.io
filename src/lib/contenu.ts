import { getCollection, getEntry } from 'astro:content';
import { join } from 'node:path';
import { marked } from 'marked';
import sharp from 'sharp';

const fiche = async (nom: any): Promise<any> => {
  const f = await getEntry(nom, 'fiche');
  if (!f) throw new Error(`Fiche d'accueil introuvable : ${nom}`);
  return f.data;
};

/** Projets publiés : d'abord ceux de l'accueil, dans l'ordre choisi, puis les autres. */
export async function getProjets() {
  const { vedette, autres } = await fiche('accueilProjets');
  const ordre = [vedette, ...autres].filter(Boolean).map(idProjet);
  const rang = (id: string) => (ordre.includes(id) ? ordre.indexOf(id) : ordre.length);
  return (await getCollection('projets', (p) => p.data.publie)).sort(
    (a, b) => rang(a.id) - rang(b.id) || a.data.titre.localeCompare(b.data.titre, 'fr')
  );
}

// Le CMS enregistre le chemin du fichier : src/content/projets/CB.md → CB
const idProjet = (chemin: string) => chemin.split('/').pop()!.replace(/\.md$/, '');

/** Tout ce que la page d'accueil affiche, sans les éléments masqués ou non publiés. */
export async function getAccueil() {
  const [p, services, bio, certifications, outils, publies] = await Promise.all([
    fiche('accueilProjets'),
    fiche('accueilServices'),
    fiche('accueilBio'),
    fiche('accueilCertifications'),
    fiche('accueilOutils'),
    getProjets(),
  ]);
  const trouver = (chemin?: string | null) => {
    if (!chemin) return undefined;
    const projet = publies.find((x) => x.id === idProjet(chemin));
    if (!projet) console.warn(`Accueil : projet ignoré, non publié ou introuvable (${chemin})`);
    return projet;
  };
  const vedette = trouver(p.vedette);
  const visibles = (l: any[]) => l.filter((x) => x.afficher);
  return {
    projets: { titre: p.titre, vedette, autres: p.autres.map(trouver).filter((x: any) => x && x !== vedette) },
    services: { ...services, services: visibles(services.services) },
    bio,
    certifications: { ...certifications, certifications: visibles(certifications.certifications) },
    outils: { ...outils, outils: visibles(outils.outils) },
  };
}

export const getArticles = async () =>
  (await getCollection('articles', (a) => a.data.publie)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

export const formaterDate = (d: Date) =>
  d.toLocaleDateString('fr-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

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
