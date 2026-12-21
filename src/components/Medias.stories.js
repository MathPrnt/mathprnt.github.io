import Medias from './Medias.astro';

const image = { fichier: '/assets/project - CB/architecture - CB.png', description: 'Architecture du design system' };
const video = { fichier: '/assets/project - CB/token naming - CB.mov', description: 'Nommage des tokens' };

export default { title: 'Composants/Médias', component: Medias, parameters: { layout: 'padded' } };

export const UneImage = { name: 'Une image', args: { bloc: { presentation: 'grille', orientation: 'paysage', elements: [image] } } };
export const Grille = { args: { bloc: { presentation: 'grille', orientation: 'paysage', elements: [image, image] } } };
export const Portrait = { args: { bloc: { presentation: 'grille', orientation: 'portrait', elements: [image, image, image] } } };
export const Carrousel = { args: { bloc: { presentation: 'carrousel', orientation: 'paysage', elements: [image, video, image] } } };
