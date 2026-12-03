import type { Capture, Couche, FeatureGroup } from './types';

const base = `${import.meta.env.BASE_URL}captures/relais-hub/`;

/** Exemple réel utilisé par le rapport de composants : textes tirés du README et des écrans de Relais Hub. */
export const relaisHub = {
  nom: 'Relais Hub',
  accroche:
    "Centre de pilotage de mon environnement de développement : un service Windows collecte les données, une interface les affiche sur le PC et le téléphone.",
  type: 'Application de bureau et mobile',
  categorie: 'Outils de bureau',
  plateformes: ['Windows', 'Android'],
  annee: '2026',
  statut: 'En développement actif',
  techno: ['C#', '.NET', 'React', 'TypeScript', 'Tauri', 'Android'],
  pointsForts: [
    'Graphe de dépendances de chaque projet et impact d’une modification',
    'Versions, tâches, budget et qualité du code au même endroit',
    'Application Android construite et livrée par la CI GitHub',
  ],
  captures: [
    { src: `${base}tableau-de-bord-1440.jpg`, legende: 'Tableau de bord' },
    { src: `${base}graphes-1440.jpg`, legende: 'Graphes des projets : éléments, liens, impact d’une modification' },
    { src: `${base}taches-1440.jpg`, legende: 'Tâches et lots' },
    { src: `${base}versions-1440.jpg`, legende: 'Versions' },
    { src: `${base}qualite-1440.jpg`, legende: 'Qualité du code' },
    { src: `${base}applications-1440.jpg`, legende: 'Applications et projets' },
  ] as Capture[],
  fonctionnalites: [
    { title: 'Pilotage', items: ['Applications et projets', 'Versions', 'Tâches et lots', 'Progression', 'Roadmap et études', 'Décommissionnement et fusion'] },
    { title: 'Qualité', items: ['Qualité du code', 'Conformité', 'Règles UI et UX', 'Dépendances, API et bases'] },
    { title: 'Intelligence artificielle', items: ['Consommation Claude', 'Hooks, skills, MCP et plugins', 'Modes de développement', 'Graphes des projets'] },
    { title: 'Système', items: ['Dépôts', 'Sauvegardes', 'Ressources', 'Journaux', 'Ports et services'] },
  ] as FeatureGroup[],
  architecture: [
    { nom: 'Interface', techno: 'React, TypeScript, Tauri', role: 'La même interface sur le PC et dans l’application Android.' },
    { nom: 'Service', techno: 'Service Windows .NET', role: 'Collecte et sert les données en HTTPS local, port 47640.' },
    { nom: 'Données', techno: 'Base locale, journal, sauvegardes', role: 'Dans le dossier de l’utilisateur, gardées à chaque mise à jour.' },
    { nom: 'Livraison', techno: 'Installateur Windows, CD GitHub', role: 'Setup.exe construit en local ; APK construit et publié par la CI.' },
  ] as Couche[],
  notes: [
    'Le service écoute seulement sur 127.0.0.1, avec un certificat propre à l’utilisateur (CN=Relais Hub) rangé dans son magasin de certificats.',
    'La mise à jour remplace l’application et le service dans Program Files, sans toucher aux données de %LOCALAPPDATA%.',
    'L’installateur pose l’application et installe ou met à jour le service Windows par un script PowerShell dédié.',
  ],
};
