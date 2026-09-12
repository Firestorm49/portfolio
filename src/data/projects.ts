import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'sigma-file-manager',
    name: 'Sigma File Manager',
    tagline: 'Gestionnaire de fichiers moderne, étendu par un écosystème de 11 extensions maison',
    description:
      'Fork personnalisé de Sigma File Manager (Tauri v2 + Vue 3 + Rust), enrichi de fonctionnalités cœur et d\'un écosystème complet d\'extensions développées sur mesure. Le fork ajoute des capacités que l\'application amont ne proposait pas : outils disque, protocole média avec CORS, onglets d\'extension, et un mécanisme de mise à jour non destructif.',
    kind: 'Application de bureau',
    status: 'En développement actif',
    year: '2026',
    platforms: ['Windows', 'Linux', 'macOS'],
    stack: ['Tauri v2', 'Vue 3', 'TypeScript', 'Rust', 'Pinia', 'Vite'],
    accent: '#5b8cff',
    highlights: [
      '11 extensions développées : lecteur multimédia, coffre-fort chiffré, Docker, SSH/FTP, Git graph…',
      'Modifications cœur en Rust : protocole média CORS + range, outils disque, plein écran réel',
      'Les pages d\'extension deviennent des onglets, au même titre que les dossiers',
      'Mise à jour non destructive : import de l\'amont dans une branche de comparaison',
    ],
    featureGroups: [
      {
        title: 'Outils disque (type Rufus)',
        items: [
          'Détection des disques amovibles : Get-Volume (Windows), lsblk (Linux), diskutil (macOS)',
          'Formatage avec élévation de privilèges : Format-Volume (UAC), mkfs.* via pkexec',
          'Écriture d\'image disque (dd) sur Linux/macOS, avec garde-fous de confirmation',
        ],
      },
      {
        title: 'Intégration système',
        items: [
          'Lancement au démarrage de la session (plugin autostart)',
          'Épinglage à la barre des tâches — option visible uniquement sous Windows',
          'Vrai plein écran fenêtre exposé aux extensions via une commande dédiée',
        ],
      },
      {
        title: 'Gestion des extensions',
        items: [
          'Installation groupée : tous les sous-dossiers d\'un dossier parent en une fois',
          'Rafraîchissement global : réinstalle chaque extension locale depuis sa source',
          'Description et icône lues depuis le manifeste, comme les extensions du marketplace',
          'Items d\'extension injectés dans le sous-menu contextuel « Nouveau »',
        ],
      },
      {
        title: 'Mises à jour maîtrisées',
        items: [
          'La vérification cible toujours le dépôt GitHub officiel',
          'La mise à jour ne fait pas de pull : elle clone l\'amont dans une branche VerifNewVersion',
          'Comparaison locale avant de réappliquer ses propres modifications',
        ],
      },
    ],
    technical: [
      'Protocole d\'URI custom sfmmedia:// en Rust : sert les fichiers locaux avec en-têtes CORS et support des range requests (206 Partial Content), réponses plafonnées à 4 Mio pour borner la RAM. Sans CORS, l\'API Web Audio refuse de traiter un média — c\'est ce qui débloque l\'amplification du volume à 250 %.',
      'Multiplateforme géré nativement : convertFileSrc génère http://sfmmedia.localhost sous Windows et sfmmedia://localhost sous Linux/macOS ; la CSP de l\'iframe a été élargie en conséquence.',
      'Onglets polymorphes : le type d\'onglet accepte désormais « extension » en plus de dossier/fichier/recherche, avec gardes pour empêcher la navigation d\'écraser un onglet d\'extension.',
      'Les extensions tournent dans un Web Worker sandboxé, avec un validateur qui interdit l\'accès direct au DOM ; l\'UI vit dans une iframe isolée qui communique par pont postMessage.',
      'Architecture de sécurité : permissions déclarées au manifeste (shell, fs.read/write, http avec allowlist d\'hôtes), accès fichiers restreint à des répertoires explicitement autorisés.',
    ],
    subComponents: {
      title: 'Les 11 extensions',
      intro:
        'Chaque extension suit la même architecture : un worker sandboxé (index.js) qui détient les permissions privilégiées et expose des commandes, et une interface embarquée (ui/*.js) rendue dans une iframe isolée qui appelle ces commandes.',
      items: [
        {
          name: 'Media Player',
          summary: 'Lecteur audio/vidéo inspiré de VLC, intégré à l\'application.',
          details: [
            'Amplification du volume jusqu\'à 250 % via une chaîne Web Audio (GainNode), impossible avec le volume HTML5 plafonné à 100 %',
            'Égaliseur 10 bandes (BiquadFilter), compresseur dynamique, élargissement stéréo mid/side',
            'Streaming des gros fichiers sans charger la RAM grâce au protocole sfmmedia:// (seek par range requests)',
            'Vrai plein écran fenêtre, vitesse 0.25×–4×, sous-titres, playlist, boucle A-B, snapshot, PiP',
            'Repli FFmpeg pour les formats non lisibles nativement (MKV, HEVC, AC3…)',
          ],
          tags: ['Web Audio', 'FFmpeg', 'streaming'],
        },
        {
          name: 'Secure Vault',
          summary: 'Chiffrement de fichiers à deux niveaux de sécurité.',
          details: [
            'AES-256-GCM avec clé dérivée par PBKDF2 (SHA-256, 250 000 itérations)',
            'Niveau 1 : clé dérivée du code PIN seul — Niveau 2 : PIN + mot de passe',
            'Conteneur .sfmenc autodescriptif : magic + octet de niveau + sel + IV + chiffré',
            'Écran de déverrouillage dédié ; le code et le mot de passe ne sont jamais stockés',
            'Clic droit → Nouveau → fichier crypté Niveau 1 ou Niveau 2',
          ],
          tags: ['AES-256-GCM', 'PBKDF2'],
        },
        {
          name: 'Docker Manager',
          summary: 'Pilotage de conteneurs et d\'images Docker.',
          details: [
            'Liste des conteneurs et images (parsing de docker --format json)',
            'Start / stop / suppression / redémarrage, consultation des logs',
            'Explorateur du système de fichiers d\'un conteneur (docker exec ls)',
            'Transfert de fichiers PC ↔ conteneur via docker cp',
            'Chargement d\'un fichier docker compose et ajout de volumes',
          ],
          tags: ['Docker CLI'],
        },
        {
          name: 'GitHub Graph',
          summary: 'Graphe de commits et pull requests.',
          details: [
            'Graphe de commits rendu en SVG avec algorithme d\'attribution de couloirs (lanes)',
            'Mode auto : dépôt du dossier ouvert — Mode manuel : compte + dépôt via l\'API GitHub',
            'Saisie directe du compte et liste déroulante des dépôts (privés inclus avec un token)',
            'Liste des pull requests ouvertes',
          ],
          tags: ['git', 'API GitHub', 'SVG'],
        },
        {
          name: 'Remote Console',
          summary: 'Console SSH et navigation FTP, façon PuTTY.',
          details: [
            'Console de commandes SSH et navigateur de fichiers distant (téléchargement via scp)',
            'Authentification par clé, ou par mot de passe via sshpass (Linux) / plink (Windows)',
            'Détection de PuTTY hors PATH et installation assistée via winget',
            'Navigation et téléchargement FTP via curl',
          ],
          tags: ['SSH', 'FTP', 'PuTTY'],
        },
        {
          name: 'AI Assistant Studio',
          summary: 'Concepteur d\'assistants IA en processus par étapes.',
          details: [
            'Création d\'assistants : prompt système + étapes numérotées formant un plan',
            'Dossier cible : le listing du dossier est injecté dans le prompt',
            'Exécution sur Claude (défaut : claude-sonnet-5) ou OpenAI, modèle configurable',
            'Accès réseau restreint par allowlist d\'hôtes dans le manifeste',
          ],
          tags: ['Claude', 'OpenAI'],
        },
        {
          name: 'Scripts Panel',
          summary: 'Lancement de scripts avec favoris.',
          details: [
            'Exécution de .bat / .cmd / .ps1 (Windows) et .sh / .bash (Linux/macOS)',
            'Favoris persistants pour un accès rapide à n\'importe quel script du disque',
            'Sortie standard et erreur affichées dans une console intégrée',
          ],
          tags: ['shell'],
        },
        {
          name: 'Archive Tool',
          summary: 'Compression et extraction façon 7-Zip.',
          details: [
            'Extraction zip, tar, tar.gz ; best-effort 7z/rar si l\'outil est présent',
            'Compression en .zip ou .tar.gz depuis le menu contextuel',
            'Multiplateforme : bsdtar sous Windows, unzip/zip/tar sous Linux',
          ],
          tags: ['tar', 'zip'],
        },
        {
          name: 'Super Copy',
          summary: 'Copie de dossiers accélérée.',
          details: [
            'Windows : robocopy /MT — copie multithread jusqu\'à 128 threads',
            'Linux/macOS : copie parallèle via find + xargs -P',
            'Gain réel sur les arborescences de nombreux fichiers (pas sur un gros fichier isolé)',
          ],
          tags: ['robocopy', 'parallélisme'],
        },
        {
          name: 'Temp & Trash',
          summary: 'Nettoyage des fichiers temporaires vers la corbeille.',
          details: [
            'Windows : envoi vers la corbeille avec élévation UAC (C:\\Windows\\Temp est protégé)',
            'Linux : corbeille XDG via gio trash / trash-cli sur /tmp et /var/tmp',
            'Les fichiers verrouillés sont ignorés, avec décompte déplacés / ignorés',
          ],
          tags: ['UAC', 'XDG trash'],
        },
        {
          name: 'Notepad & Hosts Editor',
          summary: 'Éditeur de texte et édition du fichier hosts.',
          details: [
            'Notepad : éditeur multiplateforme avec recherche/remplacement, compteur ligne-colonne',
            'Hosts Editor : lecture du fichier hosts système, écriture avec élévation (UAC / pkexec)',
            'Ajout rapide d\'entrées IP/hôte et purge du cache DNS',
          ],
          tags: ['UAC', 'pkexec'],
        },
      ],
    },
  },
  {
    id: 'workspace-manager',
    name: 'WorkspaceManager',
    tagline: 'Poste de travail développeur complet : IDE, Docker, SQL, secrets, outils et chaîne DevSecOps',
    description:
      'Application WPF qui rassemble en une seule interface tout le quotidien d\'un développeur : démarrage des IDE et des services, boîte à outils (regex, snippets, diff, encodage, génération de code), pilotage Docker, générateur de requêtes SQL, gestion des secrets sur cinq sources, et une chaîne DevSecOps complète — de l\'installation des scanners (Semgrep, Snyk, Trivy, SonarQube, DefectDojo) jusqu\'à l\'exécution des scans et la remontée des rapports.',
    kind: 'Application de bureau',
    status: 'En développement actif',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', 'WPF', '.NET 10', 'Material Design', 'WPF-UI', 'Octokit', 'SqlClient'],
    accent: '#0e7c66',
    repo: 'https://github.com/Firestorm49/WorkspaceManager',
    highlights: [
      'Démarrage en un clic des IDE (VS Code, Visual Studio, SSMS) et des services front/back/BDD',
      'Boîte à outils 6-en-1 : snippets, regex, diff, JSON, encodage/hachage, génération de record C#',
      'Chaîne DevSecOps intégrée : installation des scanners, scans et envoi vers DefectDojo',
      'Générateur SQL visuel avec JOIN automatiques par clés étrangères',
    ],
    featureGroups: [
      {
        title: 'Exécution & démarrage des IDE',
        items: [
          'Démarrage / arrêt des services : Frontend, Backend, Base de données, Librairie',
          'Ouverture directe de VS Code, Visual Studio et SQL Server Management Studio (et fermeture de SSMS)',
          'Build npm / yarn puis installation automatique dans le Frontend (build → link)',
          'Build Production et Build & Run PROD en un clic',
          'Support npm / yarn / pnpm / nuget / maven — .NET, Java, Node, Python',
        ],
      },
      {
        title: 'Outils Dev — 6 onglets',
        items: [
          'Conversion de schémas + générateur de record C# (namespace, DataAnnotations, IEquatable, Equals/GetHashCode)',
          'Snippets / Templates : bibliothèque de snippets avec recherche et classement par langage',
          'Regex Tester : expression, remplacement, multiline, ignorer la casse, patterns prêts (email, date FR, numéro FR, GUID)',
          'Diff Texte : comparaison de deux contenus',
          'Encodage / Hachage : Base64, HTML encode/decode, MD5, génération de GUID',
          'Outils JSON',
        ],
      },
      {
        title: 'Palettes de couleurs & conversion d\'images',
        items: [
          'Gestionnaire de palettes : création de plusieurs palettes, ajout et suppression de couleurs',
          'Formats HEX, RGB et HSL, avec copie en un clic',
          'Export CSS, SCSS et JSON (avec aperçu) et import JSON',
          'Convertisseur d\'images WebP ↔ PNG par glisser-déposer, avec téléchargement du résultat',
        ],
      },
      {
        title: 'Travail en cours & templates',
        items: [
          'Templates de projet : Backend, Frontend, Librairie',
          'Checklists par projet avec barre de progression et compteur d\'items complétés',
          'Notes et informations de fichier',
          'Règles de matching (une par ligne) testables directement sur un fichier sélectionné',
          'Duplication de template et ouverture rapide du dossier',
        ],
      },
      {
        title: 'Docker',
        items: [
          'Conteneurs classés par catégorie : dev, prod, recette, charge, observability',
          'Consommation CPU et RAM par conteneur',
          'Consultation des logs',
          'Démarrage automatique au boot, avec ordre de démarrage configurable',
          'Ajout de conteneur',
        ],
      },
      {
        title: 'Base de données — générateur SQL',
        items: [
          'Connexion SQL Server avec test de connexion (Microsoft.Data.SqlClient)',
          'Chargement du schéma et sélection des tables et colonnes',
          'JOIN automatiques par clés étrangères, ou JOIN manuels',
          'Aperçu SQL en direct et génération de la requête',
          'Export CSV des résultats',
        ],
      },
      {
        title: 'Secrets & tokens (5 sources)',
        items: [
          'Variables d\'environnement Windows — niveau Machine (admin) ou Utilisateur',
          'Fichiers .env de projet',
          'Secrets utilisateur .NET (dotnet user-secrets)',
          'GitHub Secrets par dépôt via l\'API Octokit',
          'Vue unifiée clé / valeur / source, avec filtre par source et par projet',
        ],
      },
      {
        title: 'DevSecOps — installation des outils',
        items: [
          'Scanners SAST / SCA : Semgrep, Snyk CLI, Trivy, OWASP Dependency-Check, dotnet-sonarscanner',
          'Plateformes : SonarQube (Docker) et DefectDojo (Docker Compose)',
          'Pré-requis gérés : WinGet, Python 3.12 (requis par Semgrep)',
          'Installation groupée « Installer tout » avec console d\'installation en direct',
        ],
      },
      {
        title: 'DevSecOps — scans & rapports',
        items: [
          'Lancement de scans Semgrep, Snyk et Trivy FS sur des cibles définies',
          'Export JSON des résultats et remontée automatique vers DefectDojo',
          'Scan SonarQube avec ouverture du dashboard',
          'Console de scan en temps réel, annulable',
          'Gestionnaire d\'outils sécurité & performance par catégorie (sast, security, performance, infra), avec vérification et installation groupées',
        ],
      },
      {
        title: 'Paramètres',
        items: [
          'Configuration des IDE et des chemins de projets (Frontend, Backend, Librairie)',
          'Démarrage automatique et ordre de démarrage Docker',
          'Connection string de la base de données',
          'URLs DefectDojo (localhost:8080) et SonarQube (localhost:9000), dossier de rapports, racine des outils',
          'Thème clair / sombre et préférences d\'interface',
        ],
      },
    ],
    technical: [
      'Architecture WPF en 13 vues modulaires, chacune dédiée à un domaine (exécution, outils, Docker, BDD, sécurité, secrets, palettes, conversion, paramètres).',
      'Couche de services isolée par source de secrets (WindowsEnvService, EnvFileService, DotNetSecretsService, GitHubSecretsService) : ajouter un backend ne touche pas à l\'interface.',
      'Modèle SecretEntry commun qui uniformise des sources hétérogènes — registre Windows, fichiers locaux, API distante GitHub.',
      'L\'écriture des variables d\'environnement au niveau Machine demande une élévation, contrairement au niveau Utilisateur : les deux chemins sont gérés séparément.',
      'La chaîne DevSecOps est pilotée par processus externes (winget, docker compose, CLI des scanners) avec sortie streamée dans une console intégrée et annulation possible.',
      'Interface construite sur Material Design et WPF-UI, avec thème clair/sombre.',
    ],
  },
  {
    id: 'jira-sprint-project',
    name: 'JiraSprintProject',
    tagline: 'Board kanban local avec suivi de temps, checklists et création de tickets par IA',
    description:
      'Application WPF de gestion de projets et de sprints façon Jira, entièrement locale. Board kanban à colonnes et vues multiples, tickets détaillés avec assignation, priorité, estimation et temps passé, checklists à progression — et une création de ticket assistée par IA via le SDK Anthropic officiel.',
    kind: 'Application de bureau',
    status: 'En développement actif',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', 'WPF', '.NET 10', 'SDK Anthropic'],
    accent: '#7c5cff',
    repo: 'https://github.com/Firestorm49/JiraLite',
    highlights: [
      'Board kanban : colonnes personnalisables et vues multiples par projet',
      'Tickets complets : assignation, priorité, temps estimé / passé, checklist à progression',
      'Création intelligente de ticket par IA (SDK Anthropic), vers la colonne de votre choix',
    ],
    featureGroups: [
      {
        title: 'Board & organisation',
        items: [
          'Gestion de projets avec liste des projets récemment ouverts',
          'Colonnes personnalisables (ajout, renommage, suppression)',
          'Vues multiples par projet : plusieurs configurations de board coexistent',
          'Déplacement des tickets d\'une colonne à l\'autre',
        ],
      },
      {
        title: 'Tickets',
        items: [
          'Titre, description et assignation (avec initiales générées pour l\'avatar)',
          'Priorité par niveaux',
          'Suivi de temps : estimation en heures et temps réellement passé, avec résumé',
          'Checklist de tâches par ticket, avec progression calculée et résumé',
          'Fenêtre d\'édition dédiée',
        ],
      },
      {
        title: 'Intelligence artificielle',
        items: [
          'Création intelligente de ticket : description en langage naturel → ticket structuré',
          'Choix de la colonne cible pour le ticket généré',
          'Génération via le SDK Anthropic officiel (Claude)',
          'Clé API saisie dans une fenêtre dédiée et gérée par un service isolé',
        ],
      },
    ],
    technical: [
      'Séparation nette Models / Services / Vues : persistance (ProjectStore), IA (AiTicketGenerator) et clé API (ApiKeyStore) sont isolées de l\'interface.',
      'Modèles réactifs implémentant INotifyPropertyChanged, avec propriétés calculées (résumé de temps, progression de checklist, initiales) directement exploitées par le binding WPF.',
      'Intégration du SDK Anthropic officiel (package NuGet Anthropic) pour la génération de contenu.',
      'La clé API passe par un service dédié plutôt que d\'être codée en dur ou stockée en clair dans les vues.',
      'Persistance locale des projets : l\'application fonctionne sans backend ni compte.',
    ],
  },
  {
    id: 'update-soft-checker',
    name: 'UpdateSoftChecker',
    tagline: 'Détecte toutes vos applications installées et les met à jour en un clic',
    description:
      'Application WinForms qui inventorie les applications installées sur le poste (winget + registre Windows), vérifie en ligne les dernières versions disponibles auprès de plusieurs sources, puis permet la mise à jour directe, individuelle ou en masse.',
    kind: 'Utilitaire de bureau',
    status: 'Fonctionnel',
    year: '2025',
    platforms: ['Windows'],
    stack: ['C#', 'WinForms', '.NET 4.8.1', 'winget', 'API GitHub', 'Chocolatey'],
    accent: '#b8860b',
    repo: 'https://github.com/Firestorm49/UpdateSoftChecker',
    highlights: [
      'Détection croisée : winget list + registre Windows (HKLM 32/64 + HKCU)',
      'Vérification en ligne via GitHub Releases, Chocolatey et scraping de l\'éditeur',
      'Mise à jour groupée en un clic, avec journal horodaté en temps réel',
    ],
    featureGroups: [
      {
        title: 'Détection et vérification',
        items: [
          'Inventaire par winget list et par le registre Windows (HKLM 32/64 bits + HKCU)',
          'Vérification en ligne via l\'API GitHub Releases pour les projets open source',
          'Vérification via l\'API NuGet de Chocolatey',
          'Scraping web de l\'URL officielle de l\'éditeur récupérée dans le registre',
          'Vérification en arrière-plan avec 5 requêtes parallèles',
        ],
      },
      {
        title: 'Mise à jour',
        items: [
          'Mise à jour directe via winget upgrade --id, avec log temps réel',
          'Mise à jour groupée de toutes les applications winget en un clic',
          'Sélection multiple par cases à cocher',
          'Accès direct à la page de release (changelog)',
        ],
      },
      {
        title: 'Interface',
        items: [
          'Recherche texte, filtre par source, affichage « mises à jour seulement »',
          'Tri par clic sur les colonnes',
          'Journal horodaté en temps réel',
          'Thème sombre moderne',
        ],
      },
    ],
    technical: [
      'Trois sources de vérification complémentaires : là où winget ne connaît pas un paquet, GitHub, Chocolatey ou le site de l\'éditeur prennent le relais.',
      'Le manifeste déclare requireAdministrator : l\'élévation UAC est demandée au lancement, car winget upgrade l\'exige.',
      'Service dédié à la lecture du registre (RegistryService) pour retrouver les applications hors winget.',
      'Limite assumée : les applications détectées uniquement par le registre, sans identifiant winget, peuvent être vérifiées mais pas mises à jour automatiquement.',
    ],
  },
  {
    id: 'localhost-dashboard',
    name: 'localhost-dashboard',
    tagline: 'Tout ce qui écoute en local, en un coup d\'œil — avec kill de process et pare-feu',
    description:
      'Dashboard Windows qui détecte automatiquement tous les ports en écoute sur la machine, sans jamais avoir à déclarer un service à la main. Vite, Node, Django, un Docker exposé : tout apparaît tout seul, avec la possibilité de tuer un process, de gérer le pare-feu et de réserver des ports.',
    kind: 'Utilitaire de bureau',
    status: 'Fonctionnel',
    year: '2025',
    platforms: ['Windows'],
    stack: ['Python 3.9+', 'tkinter', 'psutil', 'pystray', 'PyInstaller'],
    accent: '#3a5bd0',
    repo: 'https://github.com/Firestorm49/localhost-dashboard',
    highlights: [
      'Détection automatique de tous les ports en écoute — aucun service à déclarer',
      'Statut pare-feu par port, avec création/retrait de règle (UAC ponctuel)',
      'Recherche de port libre pour un nouveau projet, réservable en favori',
    ],
    featureGroups: [
      {
        title: 'Détection et actions',
        items: [
          'Scan automatique des ports en écoute via psutil.net_connections',
          'Kill d\'un process directement depuis la ligne du port concerné',
          'Filtrage des process système et bloatware (svchost, vmware, nvidia…), liste modifiable',
          'Check port : teste un port précis ou en suggère un libre automatiquement',
        ],
      },
      {
        title: 'Pare-feu Windows',
        items: [
          'Colonne de statut « exposé / non exposé » pour chaque port',
          'Création ou retrait d\'une règle entrante depuis l\'interface',
          'Invite UAC ponctuelle : pas besoin de lancer toute l\'application en administrateur',
        ],
      },
      {
        title: 'Organisation et confort',
        items: [
          'Étiquetage d\'un port avec un nom de projet et un chemin personnalisé, mémorisé',
          'Favoris manuels pour les services démarrés à la demande (affichés hors ligne si inactifs)',
          'Auto-refresh avec intervalle réglable et notification d\'apparition/disparition de port',
          'Tri des colonnes, recherche en direct, export CSV',
          'Icône dans le tray : la fenêtre se minimise au lieu de se fermer',
          'Démarrage automatique avec Windows via le registre, sans droits admin',
        ],
      },
    ],
    technical: [
      'Architecture modulaire en 7 modules : scan (scanner.py), pare-feu (firewall.py), persistance JSON (storage.py), autostart (autostart.py), tray (tray.py), interface (gui.py).',
      'L\'élévation est demandée seulement au moment d\'écrire une règle de pare-feu, pas au lancement — l\'application reste utilisable sans droits admin.',
      'Le démarrage automatique passe par le registre utilisateur (HKCU), ce qui évite toute élévation.',
      'Packaging en exécutable autonome via PyInstaller (build.bat).',
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}
