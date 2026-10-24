# Portfolio

> **État : actif** — modifications non commitées du 16/10/2026 · un seul commit
> (12/09/2026) · **pas de dépôt distant**

Site vitrine personnel (Vue 3 + Vue Router + Vite + TypeScript) qui présente les
projets de Firestorm49 : Lag File Manager et ses extensions Sigma, WorkspaceManager…

## Lancer

```powershell
npm install
npm run dev        # serveur Vite
npm run build      # vue-tsc --noEmit puis vite build → dist/
npm run preview
```

## Structure

| Fichier | Rôle |
|---|---|
| `src/data/projects.ts` | **Le contenu** : la liste des projets présentés |
| `src/data/types.ts` | Types des fiches projet |
| `src/pages/HomePage.vue` | Accueil, liste des projets |
| `src/pages/ProjectPage.vue` | Fiche d'un projet |
| `src/styles.css` | Styles |

Ajouter un projet = ajouter une entrée dans `src/data/projects.ts`.

## Déploiement

À définir (aucune CI, aucun hébergement déclaré).
