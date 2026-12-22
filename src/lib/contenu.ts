import { getCollection, getEntry } from 'astro:content';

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
  const [p, services, bio, certifications, outils, contact, publies] = await Promise.all([
    fiche('accueilProjets'),
    fiche('accueilServices'),
    fiche('accueilBio'),
    fiche('accueilCertifications'),
    fiche('accueilOutils'),
    fiche('accueilContact'),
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
    contact,
    outils: { ...outils, outils: visibles(outils.outils) },
  };
}

export const getArticles = async () =>
  (await getCollection('articles', (a) => a.data.publie)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
