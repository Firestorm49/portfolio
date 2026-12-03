# Portfolio

Site qui présente les projets de Landry Guillet aux recruteurs : les dépôts sont privés, le site montre
chaque projet avec ses écrans, ses fonctionnalités et son architecture.

Vue 3, Vue Router, Vite, TypeScript. Identité « Ardoise et brique » (validée le 01/12/2026), icônes du
framework lag-rift-framework. Adresse : https://firestorm49.github.io/portfolio/

## Lancer

```powershell
npm install
npm run dev        # serveur Vite, avec les pages du rapport de composants (/portfolio/rapport-composants)
npm run build      # vue-tsc, vite build, puis copie de index.html en 404.html pour GitHub Pages
npm run preview
```

## Où est quoi

| Fichier | Rôle |
|---|---|
| `src/data/projects.ts` | les fiches des projets |
| `src/data/phares.ts` | Relais Hub, l'ordre des projets phares, leurs écrans prévus et leur architecture |
| `public/captures/<id>/` | les écrans d'un projet : `1.jpg`, `2.jpg`… (1440 px de large), pris en compte sans toucher au code |
| `public/cv-landry-guillet.pdf` | le CV téléchargé par les boutons « CV » |
| `src/styles/jetons.css` | couleurs, espacements, rayons, polices, en clair et en sombre |
| `src/components/` | les 26 composants validés dans `rapports/rapport-composants-v1.html` |
| `src/pages/` | accueil, fiche projet, mentions légales, page introuvable |
| `rapports/` | rapport de composants et maquette, avec les réponses |

Ajouter un projet : une entrée dans `src/data/projects.ts`, puis ses écrans dans `public/captures/<id>/`.

## Publication

`.github/workflows/publication.yml` construit le site à chaque changement sur `main` et le pousse sur la
branche `gh-pages`, sans artefact. Réglage à faire une fois dans le dépôt GitHub : Settings > Pages > Source
« Deploy from a branch », branche `gh-pages`. Le dépôt doit être public, sauf avec une offre GitHub payante.

`.github/workflows/qualite-supervision.yml` reste le fichier commun de qualité (SonarQube, Grype, Gitleaks).
