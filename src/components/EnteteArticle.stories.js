import EnteteArticle from './EnteteArticle.astro';

export default {
  title: 'Composants/En-tête d’article',
  component: EnteteArticle,
  args: {
    titre: 'Gouvernance de design',
    etiquettes: ['Design system', 'Design operations', 'Design UI'],
    details: ['Client: Croix Bleue, 2025-2026', 'Rôle: Designer principal, consultation'],
  },
};

export const AvecImage = {
  name: 'Avec image',
  args: { image: '/assets/project - CB/thumbnail - CB.png', image_description: 'Aperçu du projet' },
};
export const ImageAVenir = { name: 'Image à venir', args: { heroVide: true } };
export const SansImage = { name: 'Sans image' };
