---
titre: Gouvernance de design
publie: true
ordre: 1
vedette: true
carte:
  titre: Gouvernance de design
  surtitre: Projet vedette · Croix Bleue
  description: 'Unification de l''expérience numérique de Croix Bleue Voyage sur trois plateformes, autour d''un design system central. L''objectif : réduire la duplication de composantes, la dette visuelle et les frictions entre design et développement.'
image: /assets/project - CB/thumbnail - CB.png
image_description: Aperçu du projet gouvernance de design Croix Bleue
etiquettes:
- Design system
- Design operations
- Design UI
client: Croix Bleue, 2025-2026
role: Designer principal, consultation
introduction: Dans le cadre d'un mandat de gouvernance design pour Croix Bleue, j'ai agi comme designer principal pour mener un projet d'unification de l'expérience numérique multiplateforme. Entre juin 2025 et juin 2026, l'objectif était de structurer et de consolider un design system central capable de soutenir trois environnements, le site web, le Quoter Voyage et l'Espace Client, tout en réduisant la duplication, la dette visuelle et les frictions entre design et développement.
sections:
- type: texte
  titre: Contexte
  contenu: |
    Au départ, chaque plateforme s'appuyait sur un langage visuel développé de façon indépendante, ce qui a entraîné des écarts progressifs et une cohérence d'ensemble difficile à maintenir. Les design systems existants étaient peu adoptés et insuffisamment gouvernés, et plusieurs itérations s'éloignaient de la source en recourant à des composants détachés.

    Il en résultait une dette visuelle, des frictions dans la collaboration entre design et développement, et une expérience inégale selon les points de contact, un déséquilibre parfois accentué par la coexistence de plusieurs systèmes, dont un hybride avec l'ancienne version du Material Design System.
- type: texte
  titre: Objectif
  contenu: |
    L'objectif de mon mandat était de mettre en place une gouvernance design pour les différentes plateformes de Croix Bleue Voyage. La mise en place, l'unification et le maintien du design system pour les trois plateformes faisaient partie de mes responsabilités, avec trois priorités concrètes :

    - réduire la duplication de composantes à l'intérieur des différentes plateformes
    - réutiliser le plus possible les composantes fondatrices
    - réduire le coût de maintenance du système de design central et de ceux contextuels à chaque plateforme

    L'ensemble visait à améliorer l'efficacité de la conception des initiatives numériques au sein de l'organisation.
- type: texte
  titre: Mon rôle
  contenu: |
    Mon rôle, en tant que consultant autonome pour cette partie du mandat, était d'effectuer un audit des processus et de l'environnement de travail du design au sein de l'entreprise. À partir de cet audit, j'ai proposé une architecture pour ces environnements et leurs workflows. L'objectif final était de livrer un design system adapté à leurs besoins et à leurs ressources, tout en respectant les meilleures pratiques de l'industrie.
- type: texte
  titre: Processus
  contenu: |
    ### Architecture grossière

    J'ai débuté par établir grossièrement l'architecture du nouvel environnement de travail, en créant les différents dossiers pour les trois plateformes gérées.

    ### Audit des composantes

    J'ai ensuite fait un audit de tous les fichiers de travail existants pour identifier les dernières composantes livrées et les regrouper sous des composantes communes.

    ### Reconstruction des composantes communes

    J'ai recréé les composantes communes aux différentes plateformes en construisant une librairie de design tokens selon les standards actuels de l'industrie, tout en uniformisant les composantes semblables pour minimiser les redondances et les divergences entre interfaces. J'ai commencé par les composantes communes pour obtenir un maximum d'impact en un minimum de temps, afin de mettre en place les standards qui allaient supporter le reste de la refonte technique des interfaces de la Croix Bleue.
- type: medias
  presentation: carrousel
  orientation: paysage
  elements:
  - fichier: /assets/project - CB/buttons - CB.mov
    description: Composantes boutons du design system Croix Bleue
  - fichier: /assets/project - CB/variables - CB.mov
    description: Variables du design system Croix Bleue
  - fichier: /assets/project - CB/token naming - CB.mov
    description: Nommage des tokens du design system Croix Bleue
- type: texte
  contenu: |
    ### Construction des composantes locales

    Pour chaque plateforme, j'ai construit les composantes locales au fur et à mesure des projets d'amélioration ou de refonte, pour implémenter progressivement le design system à travers l'écosystème numérique de l'organisation.

    ### Le site web comme projet pilote

    La refonte technique complète du site web a été l'un des projets majeurs de ce mandat : elle a permis de créer des composantes de contenu connectées directement au CMS Magnolia, facilitant la création et le maintien de l'information de pages. Ce projet a permis d'obtenir rapidement une version 1.0 complète du design system local pour le site web. Le Quoter et l'Espace Client, eux, sont en implémentation progressive.
- type: texte
  titre: Architecture du système
  contenu: |
    L'architecture du nouvel environnement est composée de quatre fichiers de design system : trois indépendants et un principal. Chaque fichier indépendant correspond à une plateforme de l'entreprise (Site Web, Quoter et l'Espace Client) sans lien direct entre eux. Ils sont tous reliés au fichier Fondation, qui leur donne accès à toute la librairie de style et aux composantes communes (boutons, champs utilisateur, boîtes d'info, étiquettes, etc.).

    En complément, des fichiers de travail accueillent tous les projets en cours : c'est là que les designers construisent leurs écrans et que les développeurs consultent les spécifications techniques. Chaque plateforme a son propre fichier de travail, connecté à la fois à son design system contextuel et au design system Fondation commun aux trois.
- type: medias
  presentation: grille
  orientation: paysage
  elements:
  - fichier: /assets/project - CB/architecture - CB.png
    description: Architecture du design system Croix Bleue
- type: texte
  titre: Défis / décisions notables
  contenu: |
    Les défis les plus importants sont survenus au niveau des composantes d'en-tête de page et des différents layouts de contenu dans le corps des pages. Il fallait s'assurer que ces deux modules soient suffisamment flexibles pour couvrir tous les cas d'affichage actuels ainsi que les besoins futurs de l'équipe marketing, habituée à des pages entièrement personnalisées. J'ai dû créer plusieurs variantes de chacun de ces modules pour offrir une flexibilité satisfaisante sans sacrifier la cohérence du système.
- type: medias
  presentation: grille
  orientation: paysage
  elements:
  - fichier: /assets/project - CB/content flexibility.mov
    description: Flexibilité des modules de contenu du design system Croix Bleue
- type: texte
  titre: Résultats livrés
  contenu: |
    - Une bibliothèque Figma simplifiée, propre et conforme aux standards actuels de l'industrie
    - Une architecture de bibliothèques de composantes interreliées, permettant une scalabilité indépendante pour chaque plateforme
    - Une bibliothèque locale pour chacune des trois plateformes (site web, Quoter, Espace Client)
    - Une bibliothèque de composantes mère qui nourrit et maintient ces bibliothèques locales lors de changements globaux du langage visuel
- type: medias
  presentation: grille
  orientation: paysage
  elements:
  - fichier: /assets/project - CB/CB - typography.mov
    description: Typographie du design system Croix Bleue
- type: texte
  titre: Impact
  contenu: |
    L'instauration de ce design system a permis de livrer des initiatives qui, autrement, auraient pris beaucoup plus de temps, compte tenu de la complexité de l'écosystème et de l'absence de normes visuelles claires.

    **Résultat marquant : le site web a été entièrement refait en moins de deux mois**, en temps partiel et en parallèle d'autres mandats. Auparavant monté de façon personnalisée pour chacune de ses pages, le site repose maintenant sur une structure en modules de contenu, ce qui permet aux équipes marketing de monter de nouvelles pages rapidement à l'aide de la librairie visuelle créée dans le cadre de ce projet.
---
