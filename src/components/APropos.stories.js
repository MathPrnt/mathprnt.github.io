import APropos from './APropos.astro';

const certification = (titre, organisme) => ({
  titre,
  organisme,
  description: 'Une phrase sur ce que la formation couvre.',
  image: '/assets/certifications/Memorisely - AI design system.png',
});

export default {
  title: 'Sections/À propos',
  component: APropos,
  args: {
    bio: { titre: 'À propos', accroche: 'Une phrase d’accroche.', texte: 'Premier paragraphe de la bio.\n\nDeuxième paragraphe.' },
    certifications: {
      titre: 'Formations & certifications',
      certifications: [certification('Première formation', 'Organisme · 2026'), certification('Deuxième formation', 'Organisme · 2025'), certification('Troisième formation', 'Organisme · 2024')],
    },
    outils: { titre: 'Suite d’outils utilisés', outils: ['Figma', 'Framer', 'Webflow', 'Claude'].map((nom) => ({ nom, icone: `/assets/${nom}.svg` })) },
  },
};

export const Complet = {};
export const BioSeulement = { name: 'Bio seulement', args: { certifications: { certifications: [] }, outils: { outils: [] } } };
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
