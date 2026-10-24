# Mohcine Khafif — Portfolio

Portfolio personnel en français, réalisé avec React 19, Vite et GSAP. Sa direction visuelle reprend Greater Studio : vert nuit, titres éditoriaux, accents bleus et roses, navigation latérale, animations au défilement et signature typographique.

## Développement

```sh
npm install
npm run dev -- --port 4173
```

## Vérification et production

```sh
npm run build
npm run test:sites
```

Les fichiers statiques sont générés dans `dist/client`. Le projet conserve également le Worker et les métadonnées du modèle Product Design pour un éventuel hébergement Sites ; la publication principale utilise GitHub Pages.

## Publication GitHub Pages

Dépôt de publication : [mohcinekh1.github.io](https://github.com/mohcinekh1/mohcinekh1.github.io). Adresse publique : [https://mohcinekh1.github.io/](https://mohcinekh1.github.io/).

Le workflow `.github/workflows/deploy-pages.yml` installe les dépendances, compile le site, exécute les vérifications puis publie uniquement `dist/client` sur GitHub Pages à chaque envoi sur `main`. Dans les paramètres Pages du dépôt, la source de publication doit être **GitHub Actions**. Le workflow peut aussi être lancé manuellement depuis l’onglet Actions.

## Modifier les contenus

- `src/content.js` : projets, technologies, descriptions, liens GitHub, LinkedIn et email.
- `src/App.jsx` : sections, navigation, filtres et fenêtres de détail.
- `src/styles.css` : couleurs, polices, espacements, animations et responsive.
- `public/images` : visuels locaux issus des projets GitHub.

Le lien **Projets** du menu, de la navigation et du pied de page mène directement aux filtres et aux cartes de la galerie (`#projets`). Celle-ci présente huit applications choisies dans GitHub, avec filtres **Tous / Frontend / Backend / Mobile**. Les catégories se recoupent pour les projets full stack ; les deux mises en avant de l’accueil restent accessibles à `#a-la-une`.

## Contact

Le formulaire valide les champs puis ouvre la messagerie du visiteur avec un email prérempli. Il n’envoie pas d’email depuis un serveur et ne stocke pas les informations du visiteur. L’adresse peut également être copiée directement.

## Sources

Les contenus ont été vérifiés dans les README publics de [mohcinekh1](https://github.com/mohcinekh1). Les ressources et les adaptations de la référence sont documentées dans [SOURCES.md](./SOURCES.md).
