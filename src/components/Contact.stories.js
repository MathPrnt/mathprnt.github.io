import Contact from './Contact.astro';

export default {
  title: 'Composants/Formulaire de contact',
  component: Contact,
  args: {
    ouvert: true,
    envoi: '#',
    titre: 'Parlons de votre projet',
    introduction: 'Décrivez-moi votre besoin en quelques lignes. Je vous réponds par courriel.',
    types: ['Design system', 'Site web', 'Audit UX', 'Autre'],
    note: 'Vos informations servent uniquement à répondre à votre message.',
    succes_titre: 'Message envoyé',
    succes_texte: 'Merci! Je vous réponds dès que possible à l’adresse indiquée.',
    courriel: 'nom@exemple.com',
  },
  // Une seule fiche dans Docs : l'identifiant du formulaire doit rester unique dans la page.
  tags: ['!autodocs'],
};

export const Formulaire = {};
export const Erreurs = { name: 'Champs à corriger', args: { etat: 'erreurs' } };
export const Echec = { name: 'Envoi échoué', args: { etat: 'echec' } };
export const Succes = { name: 'Message envoyé', args: { etat: 'succes' } };
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
