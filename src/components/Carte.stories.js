import Carte from './Carte.astro';

export default {
  title: 'Composants/Carte de projet',
  component: Carte,
  args: {
    href: '#',
    surtitre: 'Application web · 2025',
    titre: 'Titre du projet',
    description: 'Une ou deux phrases qui résument le mandat et le résultat obtenu.',
    appel: 'Voir l’étude de cas',
  },
  argTypes: {
    image: { control: 'text' },
    delai: { control: 'number', description: 'Délai de l’animation d’apparition, en millisecondes' },
  },
};

export const AvecImage = { name: 'Avec image', args: { image: '/assets/project - CB/thumbnail - CB.png', alt: 'Aperçu du projet' } };
export const SansImage = { name: 'Sans image' };
export const TexteMinimal = { name: 'Texte minimal', args: { surtitre: '', description: '', appel: '' } };
