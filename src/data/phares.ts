import { projects as fiches } from './projects';
import { relaisHub } from './relaisHub';
import trouvees from 'virtual:captures';
import type { Capture, Couche, Project } from './types';

const aFournir = (...legendes: string[]): Capture[] => legendes.map((legende) => ({ src: '', legende }));

const relaisHubProjet: Project = {
  id: 'relais-hub',
  name: relaisHub.nom,
  tagline: relaisHub.accroche,
  description: relaisHub.accroche,
  kind: relaisHub.type,
  status: 'En développement actif',
  category: 'Outils de bureau',
  year: relaisHub.annee,
  platforms: relaisHub.plateformes,
  stack: relaisHub.techno,
  accent: '',
  highlights: relaisHub.pointsForts,
  featureGroups: relaisHub.fonctionnalites,
  technical: relaisHub.notes,
  captures: relaisHub.captures,
  couches: relaisHub.architecture,
};

/** Compléments des projets phares : écrans et architecture. */
const complements: Record<string, { captures: Capture[]; couches: Couche[] }> = {
  'workspace-manager': {
    captures: aFournir('Accueil : démarrage des IDE et des services', 'Outils Dev : testeur de regex', 'Docker : conteneurs par catégorie', 'Générateur SQL', 'Secrets : vue unifiée des cinq sources', 'DevSecOps : console de scan'),
    couches: [
      { nom: 'Interface', techno: 'WPF, Material Design', role: 'Une seule fenêtre, un onglet par domaine de travail.' },
      { nom: 'Services', techno: 'C#, .NET 10', role: 'Lance les IDE, les builds, les conteneurs et les scanners, avec une console en direct.' },
      { nom: 'Données', techno: 'SQL Server, Octokit', role: 'Schéma SQL lu par SqlClient ; secrets lus sur cinq sources, dont GitHub.' },
      { nom: 'Intégrations', techno: 'Semgrep, Snyk, Trivy, SonarQube, DefectDojo', role: 'Installés, lancés et remontés depuis l’application.' },
    ],
  },
  'multiverse-studio': {
    captures: aFournir('Fiche d’un personnage', 'Éditeur de masques', 'Galerie et régénération ciblée', 'File d’attente et journal en direct', 'Scène multi-LoRA'),
    couches: [
      { nom: 'Interface', techno: 'Tauri 2, React 18, TypeScript', role: 'Fiches, images, masques, prompts, scènes et file d’attente.' },
      { nom: 'Backend', techno: 'Rust', role: 'Diffuse la sortie des scripts ligne par ligne, écrit les fichiers de façon atomique.' },
      { nom: 'Pipeline', techno: 'Python, OpenCV, API ComfyUI', role: 'Nettoyage, recadrages, masques, dataset, légendes et entraînement.' },
      { nom: 'Modèles', techno: 'Qwen-Image-Edit, SDXL / Illustrious', role: 'Réglés pour 6 Go de mémoire vidéo : 4 étapes, fp8.' },
    ],
  },
  'sigma-file-manager': {
    captures: aFournir('Explorateur et onglets', 'Lecteur multimédia', 'Coffre-fort chiffré', 'Outils disque', 'Gestion des extensions'),
    couches: [
      { nom: 'Interface', techno: 'Vue 3, TypeScript, Pinia', role: 'Explorateur ; les pages d’extension s’ouvrent en onglets.' },
      { nom: 'Cœur', techno: 'Rust, Tauri v2', role: 'Outils disque, protocole média sfmmedia://, plein écran réel.' },
      { nom: 'Extensions', techno: '12 extensions maison', role: 'Lecteur, coffre-fort, Docker, SSH/FTP, graphe Git…' },
      { nom: 'Livraison', techno: 'CI GitHub, empreintes SHA-256', role: '891 tests front, 153 tests Rust, clippy et fmt bloquants.' },
    ],
  },
  'lagrift-core': {
    captures: aFournir('Bibliothèque de jeux', 'Fiche d’un jeu', 'Classement de la saison', 'Table multijoueur', 'Application Android'),
    couches: [
      { nom: 'Interface', techno: 'React 18, TypeScript, Tauri 2', role: 'Le même client sur Windows, Android et le web.' },
      { nom: 'Serveur', techno: 'Rust, axum, tokio', role: 'Un binaire, deux rôles : local hors ligne, ou maître.' },
      { nom: 'Jeux', techno: 'WebAssembly, wasmtime', role: 'Chaque jeu tourne isolé, avec une limite de calcul et sans entrées/sorties.' },
      { nom: 'Données', techno: 'SQLite, PostgreSQL, sqlx', role: 'Le même code sert les deux bases grâce à une couche de dialecte.' },
      { nom: 'Livraison', techno: 'Paquets signés, Tauri updater, Docker', role: 'Installeur Windows, build Android, image du serveur maître.' },
    ],
  },
};

/** Ordre choisi le 01/12/2026. */
export const idsPhares = ['relais-hub', 'workspace-manager', 'multiverse-studio', 'sigma-file-manager', 'lagrift-core'];

/**
 * Les écrans posés dans public/captures/<id>/ remplacent les emplacements dans l'ordre ;
 * les emplacements restants restent affichés « à fournir ».
 */
function avecEcrans(p: Project): Project {
  const prevus = p.captures ?? [];
  if (prevus.some((c) => c.src)) return p;
  const fichiers = trouvees[p.id] ?? [];
  if (!fichiers.length) return p;
  const reels = fichiers.map((f, i) => ({ src: `${import.meta.env.BASE_URL}${f}`, legende: prevus[i]?.legende ?? `${p.name}, écran ${i + 1}` }));
  return { ...p, captures: [...reels, ...prevus.slice(reels.length)] };
}

export const tousLesProjets: Project[] = [relaisHubProjet, ...fiches]
  .map((p) => ({ ...p, ...(complements[p.id] ?? {}) }))
  .map(avecEcrans);

export const phares: Project[] = idsPhares.map((id) => tousLesProjets.find((p) => p.id === id)!);

export function trouverProjet(id: string) {
  return tousLesProjets.find((p) => p.id === id);
}
