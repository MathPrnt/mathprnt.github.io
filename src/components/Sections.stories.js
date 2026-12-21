import Sections from './Sections.astro';
import ColonneArticle from '../stories/ColonneArticle.astro';

export default {
  title: 'Sections/Contenu d’article',
  component: ColonneArticle,
  subcomponents: { Sections },
};

const texte = 'Un paragraphe avec du **gras**, de l’*italique* et un [lien](#).\n\n### Sous-titre\n\n- Premier point\n- Deuxième point\n';
const medias = {
  type: 'medias',
  presentation: 'grille',
  orientation: 'paysage',
  elements: [{ fichier: '/assets/project - CB/architecture - CB.png', description: 'Architecture' }],
};

export const Texte = { args: { sections: [{ type: 'texte', titre: 'Titre de section', contenu: texte }] } };
export const TexteEtMedias = { name: 'Texte et médias', args: { sections: [{ type: 'texte', titre: 'Titre de section', contenu: texte }, medias] } };
export const Citation = { args: { sections: [{ type: 'citation', texte: 'Une citation mise en évidence.' }] } };
