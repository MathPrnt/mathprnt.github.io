# Portfolio — Mathieu Parent

Site statique Astro. Le contenu se modifie dans [Pages CMS](https://app.pagescms.org), chaque enregistrement republie le site.

| Quoi | Où |
|---|---|
| Accueil (projets affichés, services, bio, certifications, outils) | `src/content/accueil/` |
| Projets | `src/content/projets/` |
| Articles | `src/content/articles/` |
| Images et vidéos | `public/assets/` |
| Styles, tokens et scripts | `public/` |
| Envoi du formulaire de contact | `formulaire/` |
| Gabarit de l'accueil | `src/pages/index.astro` |
| Formulaires du CMS | `.pages.yml` |

## Mise en service
1. Dans GitHub : Settings → Pages → Source → **GitHub Actions**.
2. Mettre ces fichiers sur la branche `main`.
3. Se connecter à app.pagescms.org avec GitHub et y installer l'application pour ce dépôt seulement.

## Travailler en local
`npm install`, puis `npm run dev`. Node 22.23.4 ou plus récent requis.

## Storybook
`npm run storybook`, puis http://localhost:6006. Les fiches sont à côté des composants (`src/components/*.stories.js`) et les tokens dans `src/stories/fondations/`. Il est publié avec le site à https://mathprnt.github.io/storybook/ (accessible à toute personne qui a le lien).

## Bon à savoir
- Un contenu non publié n'apparaît pas sur le site, mais reste lisible dans le dépôt s'il est public.
- L'adresse d'une page vient du nom de son fichier : `CB.md` donne `/project-CB.html`.
- Si un champ obligatoire manque ou si une image est introuvable, la publication échoue et la version précédente du site reste en ligne.
