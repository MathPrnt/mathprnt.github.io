import Projets from './Projets.astro';

const projet = (id, titre, image) => ({
  id,
  data: { titre, image, image_description: '', carte: { surtitre: 'Type de mandat · 2026', description: 'Résumé du projet en une ou deux phrases.' } },
});
const vedette = projet('vedette', 'Projet vedette', '/assets/project - CB/thumbnail - CB.png');
const autres = [projet('un', 'Premier projet'), projet('deux', 'Deuxième projet')];

export default { title: 'Sections/Projets', component: Projets, args: { titre: 'Projets' } };

export const VedetteEtGrille = { name: 'Vedette et grille', args: { vedette, autres } };
export const VedetteSeule = { name: 'Vedette seule', args: { vedette, autres: [] } };
export const GrilleSeule = { name: 'Grille seule', args: { autres } };
