import Services from './Services.astro';

const service = (titre, icone, inclus = []) => ({
  titre,
  icone: `/assets/services/${icone}.svg`,
  description: 'Ce que le service couvre, en deux ou trois phrases.',
  inclus,
});

export default {
  title: 'Sections/Services',
  component: Services,
  args: {
    titre: 'Services de design numériques',
    accroche: 'Du cadrage à la livraison, j’interviens là où votre produit en a besoin.',
    note: 'Sur un mandat complet ou sur une étape précise.',
    services: [
      service('Design system', '01-design-system', ['Mise en place', 'Refonte']),
      service('Design d’applications web', '03-applications-web'),
      service('Audit UX', '10-audit-ux'),
    ],
  },
};

export const Defaut = { name: 'Défaut' };
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
