# Portfolio

Site perso construit avec [Astro](https://astro.build). Le contenu (projets, expériences, études, profil) est séparé du code : chaque élément est un fichier Markdown ou JSON, et le site génère les pages tout seul.

## Modifier le contenu sans toucher au code

L'édition passe par [Pages CMS](https://pagescms.org) :

1. Aller sur https://app.pagescms.org et se connecter avec GitHub.
2. Ouvrir ce dépôt. Les rubriques Projets, Expériences, Études, Événements et Profil apparaissent.
3. Ajouter ou modifier un élément, puis enregistrer. Pages CMS fait un commit sur le dépôt, et l'hébergeur reconstruit le site.

Cocher « Épinglé » sur un projet ou une expérience le fait passer en tête de liste. Les projets épinglés apparaissent aussi dans la section « À la une » de l'accueil.

## Français et anglais

Le site existe en français (à la racine) et en anglais (sous `/en`), avec un bouton FR / EN dans le menu.

- Les textes fixes (menu, titres de sections, types d'événements, tags courants) sont traduits dans `src/lib/i18n.ts`.
- Chaque fiche a des champs « (anglais) » dans Pages CMS : titre, résumé, description, rôle, résultat. Ils sont facultatifs.
- Si un champ anglais est vide, la page anglaise affiche le texte français. Sur un navigateur qui sait traduire lui-même (Chrome récent), ces passages sont traduits automatiquement, ou un bouton le propose. Aucune clé ni service externe n'est nécessaire.

Les champs proposés dans l'interface sont définis dans `.pages.yml`. Si on ajoute un champ, il faut aussi l'ajouter dans `src/content.config.ts`.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/content/projets/` | Un fichier par projet. Le champ `univers` (`dev` ou `jeu`) décide de la page où il apparaît. |
| `src/content/experiences/` | Expériences professionnelles |
| `src/content/etudes/` | Formations |
| `src/content/evenements/` | Hackathons, game jams, salons, ateliers et associations (page Événements). Le champ `projet` relie un événement à la page d'un projet. |
| `src/data/profil.json` | Nom, accroche, présentation (et leurs versions anglaises), liens |
| `src/pages/[...lang]/` | Les pages, générées une fois en français et une fois en anglais |
| `public/images/` | Images envoyées depuis l'interface (couverture et galerie des projets, images des expériences) |
| `src/styles/global.css` | Couleurs et polices de chaque univers |

## Lancer en local

```sh
npm install
npm run dev
```

Le site est alors sur http://localhost:4321. `npm run build` génère le site statique dans `dist/`.

## Hébergement

Le site est publié sur GitHub Pages : https://eliestroun14.github.io

À chaque commit sur `main` (y compris depuis Pages CMS), le workflow `.github/workflows/deploy.yml` reconstruit le site et le met en ligne en une à deux minutes. L'avancement se suit dans l'onglet Actions du dépôt.

Le site est entièrement statique (commande de build `npm run build`, dossier `dist`) : il pourra plus tard être servi par n'importe quel serveur web (nginx, Caddy) sur un home lab.
