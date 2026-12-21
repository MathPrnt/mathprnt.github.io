import ListeArticles from './ListeArticles.astro';

const article = (id, titre, date) => ({ id, data: { titre, date, resume: 'Résumé de l’article en une ou deux phrases.' } });

export default { title: 'Sections/Articles', component: ListeArticles };

export const Defaut = {
  name: 'Défaut',
  args: { articles: [article('un', 'Premier article', '2026-12-21'), article('deux', 'Deuxième article', '2026-12-14')] },
};
