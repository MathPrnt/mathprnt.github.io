import Navigation from './Navigation.astro';

export default { title: 'Composants/Navigation', component: Navigation };

export const Accueil = {
  args: {
    liens: [
      { href: '#projets', titre: 'Projets' },
      { href: '#services', titre: 'Services' },
      { href: '#about', titre: 'À propos' },
    ],
    bouton: { href: '#contact', titre: 'Travaillons ensemble' },
  },
};

export const PageDeProjet = {
  name: 'Page de projet',
  args: {
    retour: true,
    actif: '#cb',
    liens: [
      { href: '#cb', titre: 'Gouvernance de design' },
      { href: '#oasis', titre: 'Stratégie UX' },
    ],
  },
};

export const Mobile = { ...Accueil, globals: { viewport: { value: 'mobile' } } };
