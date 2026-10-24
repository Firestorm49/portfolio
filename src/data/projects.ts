import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'sigma-file-manager',
    name: 'Lag File Manager',
    tagline: 'Fork de Sigma File Manager, étendu par un écosystème de 12 extensions maison',
    description:
      'Lag File Manager est un fork personnalisé de Sigma File Manager (Tauri v2 + Vue 3 + Rust), enrichi de fonctionnalités cœur et d\'un écosystème complet d\'extensions développées sur mesure. Le fork ajoute des capacités que l\'application amont ne proposait pas : outils disque, protocole média avec CORS, onglets d\'extension, et un mécanisme de mise à jour non destructif.',
    kind: 'Application de bureau',
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows', 'Linux', 'macOS'],
    stack: ['Tauri v2', 'Vue 3', 'TypeScript', 'Rust', 'Pinia', 'Vite'],
    accent: '#5b8cff',
    repo: 'https://github.com/Firestorm49/lag-file-manager',
    highlights: [
      '12 extensions développées : lecteur multimédia, coffre-fort chiffré, Docker, SSH/FTP, Git graph…',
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
      'Outils disque durcis en 2.3.0 : cible revalidée côté Rust contre l\'énumération des disques amovibles (disque système exclu), script root constant avec arguments séparés, PowerShell élevé en -EncodedCommand et code de sortie réellement lu.',
      'Qualité : 891 tests front, 153 tests Rust, clippy -D warnings et cargo fmt en CI, installeur publié avec empreintes SHA-256.',
      'Protocole d\'URI custom sfmmedia:// en Rust : sert les fichiers locaux avec en-têtes CORS et support des range requests (206 Partial Content), réponses plafonnées à 4 Mio pour borner la RAM. Sans CORS, l\'API Web Audio refuse de traiter un média — c\'est ce qui débloque l\'amplification du volume à 250 %.',
      'Multiplateforme géré nativement : convertFileSrc génère http://sfmmedia.localhost sous Windows et sfmmedia://localhost sous Linux/macOS ; la CSP de l\'iframe a été élargie en conséquence.',
      'Onglets polymorphes : le type d\'onglet accepte désormais « extension » en plus de dossier/fichier/recherche, avec gardes pour empêcher la navigation d\'écraser un onglet d\'extension.',
      'Les extensions tournent dans un Web Worker sandboxé, avec un validateur qui interdit l\'accès direct au DOM ; l\'UI vit dans une iframe isolée qui communique par pont postMessage.',
      'Architecture de sécurité : permissions déclarées au manifeste (shell, fs.read/write, http avec allowlist d\'hôtes), accès fichiers restreint à des répertoires explicitement autorisés.',
    ],
    subComponents: {
      title: 'Les extensions',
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
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', 'WPF', '.NET 10', 'Material Design', 'Octokit', 'SqlClient'],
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
          'Convertisseur d\'images WebP → PNG par glisser-déposer, avec téléchargement du résultat',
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
          'GitHub Secrets par dépôt via l\'API Octokit (lecture)',
          'Vue unifiée clé / valeur / source, avec filtre par source et par projet',
        ],
      },
      {
        title: 'DevSecOps — installation des outils',
        items: [
          'Scanners SAST / SCA : Semgrep, Snyk CLI, Trivy, OWASP Dependency-Check, dotnet-sonarscanner',
          'Plateformes : SonarQube (Docker) et DefectDojo',
          'Pré-requis gérés : WinGet, Python 3.12 (requis par Semgrep)',
          'Vérification de présence et installation par outil, avec console en direct',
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
      'Architecture WPF en vues modulaires, chacune dédiée à un domaine (exécution, outils, Docker, BDD, sécurité, secrets, palettes, conversion, paramètres).',
      'Couche de services isolée par source de secrets (WindowsEnvService, EnvFileService, DotNetSecretsService, GitHubSecretsService) : ajouter un backend ne touche pas à l\'interface.',
      'Modèle SecretEntry commun qui uniformise des sources hétérogènes — registre Windows, fichiers locaux, API distante GitHub.',
      'L\'écriture des variables d\'environnement au niveau Machine demande une élévation, contrairement au niveau Utilisateur : les deux chemins sont gérés séparément.',
      'La chaîne DevSecOps est pilotée par processus externes (winget, docker compose, CLI des scanners) avec sortie streamée dans une console intégrée et annulation possible.',
      'Interface construite sur Material Design, avec thème clair/sombre.',
    ],
  },
  {
    id: 'jira-sprint-project',
    name: 'JiraLite',
    tagline: 'Gestion de sprints locale : board kanban, backlog, suivi de temps et création de tickets par IA',
    description:
      'Application WPF de gestion de projets et de sprints façon Jira, entièrement locale. Sprints avec backlog et clôture assistée, board kanban à glisser-déposer avec recherche et filtres, tickets détaillés avec estimation, temps passé et checklist — et une création de ticket assistée par IA dont le modèle se choisit dans les réglages.',
    kind: 'Application de bureau',
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', 'WPF', '.NET 10', 'xUnit', 'DPAPI', 'GitHub Actions'],
    accent: '#7c5cff',
    repo: 'https://github.com/Firestorm49/JiraLite',
    highlights: [
      'Sprints planifiés, actifs ou terminés, avec backlog et report des tickets à la clôture',
      'Board à glisser-déposer, recherche insensible aux accents, filtres par assigné et priorité',
      'Création de ticket par IA, modèle configurable, clé API chiffrée avec DPAPI',
      'Cœur testé (114 tests) et exécutable autonome publié par la CI',
    ],
    featureGroups: [
      {
        title: 'Sprints',
        items: [
          'Nom, objectif, dates et état (planifié, actif, terminé) ; un seul sprint actif à la fois',
          'Vue Backlog avec « Planifier dans » et sélecteur de sprint sur chaque ticket',
          'Clôture : les tickets non terminés vont au backlog, au sprint suivant ou dans un nouveau sprint',
          'Indicateurs : tickets, tickets terminés, heures passées sur estimées',
        ],
      },
      {
        title: 'Board',
        items: [
          'Colonnes personnalisables et vues multiples par projet',
          'Glisser-déposer des cartes entre colonnes et dans une colonne',
          'Recherche plein texte insensible à la casse et aux accents',
          'Filtres par assigné (dont « non assigné ») et par priorité',
        ],
      },
      {
        title: 'Tickets',
        items: [
          'Titre, description, assignation et priorité',
          'Estimation en heures et temps réellement passé',
          'Checklist de tâches avec progression',
        ],
      },
      {
        title: 'Intelligence artificielle',
        items: [
          'Description en langage naturel → ticket structuré, dans la colonne choisie',
          'Modèle choisi dans une liste ou saisi librement',
          'Erreurs d\'API, réseau et délai expiré expliquées, génération annulable',
          'Clé API chiffrée avec DPAPI ; une ancienne clé en clair est migrée automatiquement',
        ],
      },
    ],
    technical: [
      'Logique isolée dans une bibliothèque JiraLite.Core (net10.0) testée sous Linux comme sous Windows ; l\'application WPF ne garde que l\'interface.',
      'Format de fichier versionné : un projet de l\'ancien format est migré sans perte, avec une copie de sauvegarde.',
      'Sauvegardes atomiques ; un fichier corrompu est mis de côté et n\'empêche plus le démarrage.',
      'Protection DPAPI injectée derrière une abstraction, ce qui permet de tester la migration de clé avec un faux protecteur.',
      'CI Windows : build Release et tests à chaque push, exécutable self-contained publié sur étiquette.',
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
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', 'WinForms', '.NET 10', 'winget', 'API GitHub', 'Chocolatey'],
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
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['Python 3.10+', 'tkinter', 'psutil', 'pystray', 'PyInstaller'],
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
      'Suppression ciblée : seules les règles marquées du groupe localhost-dashboard sont retirées, jamais une règle tierce ; commandes PowerShell en -EncodedCommand avec code de retour UAC distingué.',
      'Lecture du pare-feu en une seule requête JSON dans un thread de fond : l\'interface ne gèle plus.',
      '159 tests pytest, ruff, CI Ubuntu + Windows qui construit l\'exe et vérifie son lancement.',
      'L\'élévation est demandée seulement au moment d\'écrire une règle de pare-feu, pas au lancement — l\'application reste utilisable sans droits admin.',
      'Le démarrage automatique passe par le registre utilisateur (HKCU), ce qui évite toute élévation.',
      'Packaging en exécutable autonome via PyInstaller (build.bat).',
    ],
  },
  // ───────────────────────── Plateforme de jeux LagRift ─────────────────────────
  {
    id: 'lagrift-core',
    name: 'LagRift Core',
    tagline: 'Un launcher de jeux en Rust où chaque jeu tourne dans un bac à sable WebAssembly, en ligne comme hors ligne',
    description:
      'LagRift Core (HubGameLab) est une plateforme façon Steam en miniature : on installe des jeux, on y joue et on retrouve son classement. Un même binaire Rust tient deux rôles — un serveur local embarqué dans l\'installeur, qui calcule les parties même sans réseau, et un serveur maître qui gère comptes, saisons et classements. La plateforme ne contient aucun jeu : elle charge des modules WASM isolés et leur transporte des octets.',
    kind: 'Plateforme de jeux',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Windows', 'Android', 'Web', 'Serveur Linux (Docker)'],
    stack: ['Rust', 'axum', 'tokio', 'sqlx', 'wasmtime', 'SQLite', 'PostgreSQL', 'React 18', 'TypeScript', 'Tauri 2', 'Docker'],
    accent: '#e0533d',
    repo: 'https://github.com/Firestorm49/HubGameLab',
    highlights: [
      'Un seul binaire, deux rôles (--mode=local|master) : une route absente d\'un rôle répond 404',
      'Jeux exécutés dans un bac à sable wasmtime avec limite de « fuel » et sans entrées/sorties',
      'Autorisations du maître signées Ed25519, outbox qui livre les scores hors ligne une seule fois',
      'Plus de 1 150 tests front (vitest) et environ 630 tests Rust',
    ],
    featureGroups: [
      {
        title: 'Serveur',
        items: [
          'Rôles local et maître dans le même binaire',
          'Comptes via OAuth Discord et invitations',
          'Saisons et classement classé',
          'Tables multijoueur sur WebSocket',
          'Rejeu de score vérifié côté serveur',
        ],
      },
      {
        title: 'Distribution',
        items: [
          'Paquets de jeux versionnés et signés par empreintes SHA-256',
          'Mises à jour automatiques signées (Tauri updater)',
          'Installeur Windows et build Android',
          'Image Docker du serveur maître',
        ],
      },
      {
        title: 'Sécurité & conformité',
        items: [
          'Jetons de session hachés en SHA-256',
          'CORS restreint et limiteur de débit',
          'Export et effacement des données personnelles',
          'Gitleaks, Sonar et audits en CI',
        ],
      },
    ],
    technical: [
      'Une couche de dialecte traduit les requêtes SQLite en PostgreSQL (dates, collations, jokers ? en $n) : le même code sert les deux bases.',
      'Cranelift compilé en opt-level=3 même en profil dev, sinon la compilation des modules WASM au démarrage prenait des dizaines de secondes.',
      'Contrat plateforme ↔ jeu en types purs (game-api), vendoré dans chaque dépôt de jeu, et CI réutilisable par les jeux.',
      'Gouvernance documentée : ADR, runbook de mise en production Go/No-Go, journal de développement et schémas C4.',
    ],
  },
  {
    id: 'lagrift-site',
    name: 'Site LagRift',
    tagline: 'Le site public de LagRift : comptes, abonnements et droits RGPD, isolé du serveur de jeu',
    description:
      'Site vitrine et espace membre de la plateforme LagRift, adossé à une petite API Node/Express sur SQLite : inscription par e-mail ou Discord, sessions révocables, abonnements et droits RGPD. Le site ne connaît pas le serveur maître : c\'est le maître qui vient lire les droits par une route unique à curseur.',
    kind: 'Site web & API',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Web'],
    stack: ['Node.js', 'Express 4', 'better-sqlite3', 'HTML/CSS/JS', 'node:test'],
    accent: '#c2410c',
    repo: 'https://github.com/Firestorm49/LagRiftCore_Site',
    highlights: [
      'Un test automatisé garantit que le site ne contient aucune adresse ni clé du serveur maître',
      'Hachage scrypt, réponse identique que le compte existe ou non',
      'Double protection CSRF (Origin + jeton), CSP stricte, cookies HttpOnly',
      '258 tests d\'intégration sur un vrai serveur HTTP',
    ],
    featureGroups: [
      {
        title: 'Comptes',
        items: [
          'Inscription e-mail avec accords CGU et âge vérifiés côté serveur',
          'Connexion Discord via une application propre au site',
          'Sessions listables et révocables',
          'Changement de mot de passe qui ferme les autres sessions',
        ],
      },
      {
        title: 'Données personnelles',
        items: [
          'Export complet des données du compte',
          'Suppression en une transaction avec secure_delete',
          'Purge automatique des sessions et du journal',
          'Pages légales : CGU, CGV, mentions, confidentialité, cookies',
        ],
      },
      {
        title: 'Intégration plateforme',
        items: [
          'Route de lecture des droits à curseur, protégée par clé de service',
          'Vitrine des classements déposée par le maître',
          'Réponses no-store',
        ],
      },
    ],
    technical: [
      'Aucune dépendance d\'authentification tierce : toutes les primitives viennent de node:crypto, avec comparaisons à temps constant.',
      'Le limiteur à fenêtre glissante compte à la fois par IP et par compte visé.',
      'Une table de droits séparée des comptes conserve les révocations après suppression d\'un compte.',
      'Lancement en double-clic sous Windows, qui génère les secrets manquants.',
    ],
  },
  {
    id: 'lagrift-godot',
    name: 'LagRift-Godot',
    tagline: 'Faire tourner des jeux Godot dans LagRift Core, avec un score vérifié par rejeu',
    description:
      'Kit qui branche un export Web de Godot 4 sur la plateforme LagRift Core. Un pont TypeScript expose le contexte de la plateforme au GDScript, et un noyau Rust compilé en WASM rejoue la partie côté serveur avant de valider un score. Deux démos le prouvent : une arène FPS 3D et Cristaux, un jeu au score vérifié.',
    kind: 'Kit de jeu',
    status: 'Fonctionnel',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Web (WebGL 2)'],
    stack: ['Godot 4.7', 'GDScript', 'Jolt Physics', 'Rust', 'WebAssembly', 'TypeScript'],
    accent: '#478cbf',
    repo: 'https://github.com/Firestorm49/LagRift-Godot',
    highlights: [
      'Score anti-triche rejoué par le même module WASM que celui du navigateur',
      'Noyau déterministe en entiers uniquement',
      'Arène 3D : 56 corps rigides, drones guidés par navmesh, son spatialisé',
      'Kit réutilisable, recopiable tel quel dans un nouveau jeu',
    ],
    featureGroups: [
      {
        title: 'Kit',
        items: [
          'Autoloads Plateforme et Noyau',
          'ABI JSON en mémoire WASM',
          'Pont window.LagRiftPont vers la plateforme',
          'Sortie console de Godot redirigée',
        ],
      },
      {
        title: 'Démos',
        items: [
          'Arène FPS de nuit avec armes et impacts selon la matière',
          'IA de drones avec évitement',
          'Cristaux, jeu rejouable au score vérifié',
        ],
      },
      {
        title: 'Vérification',
        items: [
          'Test de fumée Godot headless',
          'Tests Rust sur le déterminisme',
          'Test de bout en bout Chromium avec captures',
        ],
      },
    ],
    technical: [
      'Rendu Compatibility, le seul exportable en Web, et Jolt épinglé.',
      'Positions stockées en millièmes de pixel pour rester en entiers.',
      'Le vérificateur lit le journal de partie sur stdin et rend un verdict JSON motivé sur stdout.',
    ],
  },
  {
    id: 'battle-lab',
    name: 'Battle-Lab',
    tagline: 'Auto-battler de laboratoire, de 2 à 8 joueurs',
    description:
      'On recrute des spécimens, on prélève des fioles et on améliore sa bande, puis les combats se résolvent seuls. 12 peuples, environ 300 cartes et 22 héros, en solo, multijoueur ou duo. Le jeu le plus abouti du catalogue LagRift.',
    kind: 'Jeu — auto-battler',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#16a34a',
    repo: 'https://github.com/Firestorm49/BattleLab',
    highlights: [
      '2 à 8 joueurs, plus un mode duo',
      '12 peuples et environ 300 cartes décrits en JSON',
      'Éditeur de contenu intégré à l\'administration',
      'Combat rejouable et tests de déterminisme',
    ],
    featureGroups: [
      {
        title: 'Partie',
        items: ['Taverne et recrutement', 'Fioles et sorts', 'Combat rejoué image par image', 'Lobby de fin et classement'],
      },
      {
        title: 'Outils',
        items: ['Administration des peuples et de la saison', 'Aperçu des écrans', 'Binaire d\'équilibrage', 'Passages de conformité automatisés'],
      },
    ],
    technical: [
      'Le moteur s\'exécute côté serveur dans un bac à sable wasmtime avec un budget de 200 M de « fuel » par intention.',
      'Les panic du module sont convertis en erreurs propres par l\'hôte.',
      'Interface responsive testée en tactile et en rotation.',
    ],
  },
  {
    id: 'anaclose',
    name: 'ANACLOSE',
    tagline: 'Diriger. Décider. Dominer.',
    description:
      'Simulation politique solo : on gouverne Valoria pendant 21 ans avec une seule élection, un parlement indocile et une caisse noire à cacher. Moteur Rust déterministe et contenu de très grande taille : 3 817 lois, 168 crises, 90 personnages et 80 pays.',
    kind: 'Jeu — simulation politique',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#7c3aed',
    repo: 'https://github.com/Firestorm49/ANACLOSE',
    highlights: [
      '3 817 lois, 99 sujets et 168 crises',
      '48 primitives d\'effet sur 48 pilotées par le contenu',
      'Validateur de contenu intégré',
      'Contenu compressé à 1,2 Mo sur le réseau',
    ],
    featureGroups: [
      {
        title: 'Gouverner',
        items: ['Lois et parlement', 'Élection unique', 'Caisse noire', 'Arbre de recherche de 45 nœuds'],
      },
      {
        title: 'Intrigue',
        items: ['Complots', 'Indices faux', 'Renseignement', '90 personnages'],
      },
    ],
    technical: [
      'Moteur pur, sans entrées/sorties, couvert par plus de 1 400 tests Rust.',
      'Traduction en deux langues (774 clés).',
      'Images converties en WebP (−81 % de poids) et portraits avec repli en monogramme.',
    ],
  },
  {
    id: 'iron-destination',
    name: 'Iron Destination',
    tagline: 'Construction de réseau ferré — tes villes ne sont pas des points, ce sont des gens',
    description:
      'Jeu de plateau numérique de 2 à 5 joueurs : on pose des rails entre des villes et on affecte pour toujours leurs habitants à la forge, à l\'atelier ou à l\'exploitation. Les contrats sont secrets, et certains comptent en négatif.',
    kind: 'Jeu — plateau numérique',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#b45309',
    repo: 'https://github.com/Firestorm49/IronDestination',
    highlights: [
      '2 à 5 joueurs, table en ligne arbitrée par le serveur',
      '3 profils d\'IA',
      '« Point de non-retour » vérifié par un test : aucun poste dominant',
      '93 % de couverture de tests sur le moteur Rust',
    ],
    featureGroups: [
      {
        title: 'Réseau',
        items: ['Tronçons et gares', 'Ponts, tunnels et cols', 'Convois et fret', 'Deux cartes'],
      },
      {
        title: 'Économie',
        items: ['Trois métiers', 'Croissance des villes', 'Marché', 'Destinations secrètes, parfois négatives'],
      },
    ],
    technical: [
      'État arbitré côté serveur en ligne, avec reprise de partie.',
      'CI : moteur, audit, interface et Sonar.',
    ],
  },
  {
    id: 'night-shift',
    name: 'Night Shift',
    tagline: 'Ta tour tient la garde pendant que tu dors',
    description:
      'Tower defense incrémental à éléments de roguelite : une tour tire seule contre des vagues venues de tout le pourtour, on pilote sa composition (3 cartes parmi 9 toutes les 5 vagues) et quatre pouvoirs. Hors ligne, elle produit jusqu\'à 8 h, calculées par le serveur.',
    kind: 'Jeu — tower defense',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#1e40af',
    repo: 'https://github.com/Firestorm49/NightShift',
    highlights: [
      'Production hors ligne calculée côté serveur, avec écran de retour détaillé',
      '35 cartes et 3 synergies',
      'Arbre de progression permanent de 25 nœuds',
      'Rejeu du journal de partie côté serveur',
    ],
    featureGroups: [
      {
        title: 'Partie',
        items: ['4 pouvoirs : gel, explosion, soin, invocation', '4 types d\'ennemis', 'Choix de cartes en plein écran'],
      },
      {
        title: 'Méta',
        items: ['Arbre permanent', 'Classement et saison mensuelle', 'Plafond de production hors ligne'],
      },
    ],
    technical: [
      'Le même module Rust/WASM tourne dans le navigateur et dans le bac à sable du serveur.',
      'L\'heure vient du serveur ; la progression annoncée par le client est assainie (NaN, plafonds).',
      'Simulateur à 3 politiques d\'agent pour l\'équilibrage.',
    ],
  },
  {
    id: 'age-of-destruction',
    name: 'Age of Destruction',
    tagline: 'Onze âges, un couloir, deux bases',
    description:
      'Bataille de couloir en temps réel, en solo ou en duel : on achète des unités qui avancent seules. Chaque victime rapporte de l\'or, dépensé tout de suite, ou de l\'expérience pour passer à l\'âge suivant — et le passage d\'âge gèle la production pendant 8 s.',
    kind: 'Jeu — stratégie temps réel',
    status: 'Prototype',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#9a3412',
    repo: 'https://github.com/Firestorm49/AgeOfDestruction',
    highlights: [
      'Simulation entièrement en entiers, rejouable au bit près',
      '11 âges, 44 unités, 11 tourelles et 11 pouvoirs',
      'IA à 3 profils',
      'Outil en ligne de commande qui joue des parties entières pour l\'équilibrage',
    ],
    featureGroups: [
      {
        title: 'Jeu',
        items: ['Couloir à deux bases', 'Or ou expérience', 'Gel de 8 s au passage d\'âge', 'Tourelles et pouvoirs par âge'],
      },
    ],
    technical: [
      'Noyau sans entrées/sorties ni horloge, aucun flottant après le chargement du contenu.',
      'Le simulateur a révélé cinq défauts d\'équilibrage avant tout playtest.',
    ],
  },
  {
    id: 'die-or-conquer',
    name: 'Die or Conquer',
    tagline: 'Pas de dés. Ce que tu ignores tient lieu de hasard.',
    description:
      'Conquête de territoires au tour par tour, jusqu\'à 6 joueurs, où le combat est entièrement déterministe et où le seuil de défaite s\'affiche avant de valider. L\'incertitude vient du brouillard de guerre, filtré dans le moteur.',
    kind: 'Jeu — stratégie au tour par tour',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#991b1b',
    repo: 'https://github.com/Firestorm49/DieOrConquer',
    highlights: [
      'Combat sans aucun aléatoire',
      'Brouillard filtré côté moteur, sur la carte comme dans le journal',
      'IA qui ne triche pas, vérifiée par un test',
      'Carte de 49 territoires et 15 détroits, didacticiel en 14 étapes',
    ],
    featureGroups: [
      {
        title: 'Règles',
        items: ['Paliers et classes de masse', 'Reconnaissance', 'Capitales et ravitaillement', 'Objectifs secrets'],
      },
    ],
    technical: [
      'Un seul point de filtrage de l\'état par joueur, ce qui rend la non-triche de l\'IA structurelle.',
      'Harnais de 500 parties automatiques.',
    ],
  },
  {
    id: 'the-last-hour',
    name: 'The Last Hour',
    tagline: 'Il est 21 h. À 8 h, l\'avion décolle avec le coupable à bord.',
    description:
      'Jeu de déduction en manoir inspiré de Cluedo — 9 pièces, 8 suspects, 8 armes, 576 solutions — où une horloge remplace le dé et où chaque geste coûte des minutes. L\'IA déduit sans jamais voir l\'enveloppe.',
    kind: 'Jeu — déduction',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript'],
    accent: '#4c1d95',
    repo: 'https://github.com/Firestorm49/TheLastHour',
    highlights: [
      'Solveur à propagation de contraintes et calcul de probabilités',
      'Non-triche de l\'IA garantie par la structure et vérifiée par des tests',
      'Deux modes d\'horloge : partagée ou personnelle',
      '3 niveaux d\'IA obtenus en amputant son raisonnement',
    ],
    featureGroups: [
      {
        title: 'Tour de jeu',
        items: ['Déplacement', 'Hypothèse', 'Fouille', 'Accusation'],
      },
    ],
    technical: [
      'Le solveur ne reçoit qu\'une observation filtrée par siège.',
      'Le prix en minutes de chaque geste est affiché avant validation.',
    ],
  },
  {
    id: 'reactor-labs',
    name: 'Reactor Labs',
    tagline: 'Une seule touche. Un seul point de vie. Le réacteur ne s\'arrête jamais.',
    description:
      'Course sans fin à une touche dans un réacteur qui s\'emballe : on monte tant qu\'on appuie, on tombe dès qu\'on lâche. La difficulté est la vitesse, et elle ne redescend jamais. Jouable en solo ou à deux sur le même écran.',
    kind: 'Jeu — course sans fin',
    status: 'En développement actif',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['Rust', 'WebAssembly', 'React 18', 'TypeScript', 'Canvas 2D'],
    accent: '#0891b2',
    repo: 'https://github.com/Firestorm49/ReactorLabs',
    highlights: [
      '32 segments cotés en difficulté, tirés en fenêtre glissante',
      'Harnais de simulation de 1 000 parties',
      'Mode duo sur un même écran',
      'Tout le réglage dans le contenu, sans recompiler',
    ],
    featureGroups: [
      {
        title: 'Contenu',
        items: ['3 véhicules', '50 missions et 12 améliorations', 'Sentinelles, lasers, zappeurs et missiles'],
      },
    ],
    technical: [
      'Quatre invariants de gameplay codés en tête du noyau.',
      'Équité clavier mesurée par un agent automatique.',
    ],
  },
  {
    id: 'dossier',
    name: 'Dossier',
    tagline: 'Tu n\'as pas de scène de crime : tu as un écran',
    description:
      'Jeu d\'enquête où le jeu est un ordinateur : six applications, des pièces saisies, un bloc-notes et un tableau de liens. On extrait, on relie, on prouve. Première affaire jouable de bout en bout.',
    kind: 'Jeu — enquête',
    status: 'Prototype',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['TypeScript', 'React 18'],
    accent: '#475569',
    repo: 'https://github.com/Firestorm49/Dossier',
    highlights: [
      'Extraction libre de texte (Ctrl+E) jugée par le moteur',
      'Six applications ouvrables sur le poste simulé',
      'Analyses avec refus toujours motivés',
      'Éditeur d\'affaires dans l\'administration',
    ],
    featureGroups: [
      {
        title: 'Enquête',
        items: ['Téléphone, ordinateur, pièces papier', 'Fichiers protégés', 'Tableau de liens', 'Accusation et épilogue'],
      },
    ],
    technical: [
      'Moteur d\'enquête pur, testé en résolvant l\'affaire par les seuls gestes du joueur.',
      'Validateur de schéma pour les affaires.',
    ],
  },
  {
    id: 'owol',
    name: 'OWOL',
    tagline: 'Survivors-like dark fantasy en 3D, solo ou en coopération',
    description:
      'Le monde de Vhal-Doren disparaît sous l\'Épanchement : on survit à la marée, on devient inarrêtable et on abat le boss de la carte. Rendu 3D temps réel dans le navigateur avec post-traitement.',
    kind: 'Jeu — action roguelite',
    status: 'Prototype',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur', 'Bureau (LagRift)'],
    stack: ['TypeScript', 'React Three Fiber', 'Three.js', 'postprocessing'],
    accent: '#581c87',
    repo: 'https://github.com/Firestorm49/OWOL',
    highlights: [
      '3D temps réel avec post-traitement (N8AO)',
      '7 arènes générées par une grammaire',
      'Avatars multiples, équipement et inventaire',
      'Coopération jusqu\'à 4 joueurs prévue',
    ],
    featureGroups: [
      {
        title: 'Méta',
        items: ['Création et chargement d\'avatar', 'Équipement et inventaire', 'Escouade', 'Classement'],
      },
    ],
    technical: [
      'Simulation TypeScript dédiée, séparée du rendu.',
      'Chaîne d\'optimisation des modèles GLB (gltf-transform, meshoptimizer).',
    ],
  },
  {
    id: 'grimoire',
    name: 'Le Grimoire',
    tagline: 'Tes connaissances de développeur sont tes sorts',
    description:
      'Chaque note écrite — piège d\'un langage, commande, patron — devient un sort qui ne frappe que si l\'on connaît vraiment la réponse. Le grimoire distille de l\'essence pendant l\'absence ; les révisions en boîtes de Leitner et l\'Épreuve, un couloir d\'action avec ralenti, en font un jeu.',
    kind: 'Jeu — action & révision espacée',
    status: 'Prototype',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur (bureau et mobile)'],
    stack: ['TypeScript', 'Canvas 2D', 'Vite', 'Blender'],
    accent: '#a16207',
    highlights: [
      'Import de notes Markdown et JSON',
      'Temps ralenti au quart pendant un sort',
      'Bloom et vignette avec qualité adaptative',
      'Sons synthétisés, sans aucun fichier audio',
    ],
    featureGroups: [
      {
        title: 'Écrans',
        items: ['Grimoire', 'Atelier (idle)', 'Révision (Leitner)', 'Épreuve'],
      },
    ],
    technical: [
      'Pas de simulation fixe de 20 ms, état en centièmes et sans flottant, aléa à graine.',
      'Sprites pré-rendus sous Blender, assets CC0.',
    ],
  },
  {
    id: 'le-hameau',
    name: 'Le Hameau',
    tagline: 'Tu es la main invisible d\'une petite ville qui n\'a pas de fin',
    description:
      'City-builder d\'attente cartoon : on pose maisons, routes et commerces, puis on envoie ses habitants en mission. Attentes d\'une minute à deux jours, pas de défaite, pas de fin.',
    kind: 'Jeu — city-builder idle',
    status: 'Prototype',
    category: 'Plateforme de jeux LagRift',
    year: '2026',
    platforms: ['Navigateur (bureau et mobile)'],
    stack: ['TypeScript', 'Canvas isométrique', 'Vite'],
    accent: '#65a30d',
    repo: 'https://github.com/Firestorm49/LeHameau',
    highlights: [
      'Noyau pur, dont la pureté est vérifiée par un test qui lit le code',
      'État sans flottant',
      'Carte extensible par zones de 20 × 20',
      'Premier téléchargement tenu sous 4 Mo',
    ],
    featureGroups: [
      {
        title: 'Ville',
        items: ['Pose et déplacement de bâtiments', 'Routes revendables', 'Services locaux', 'Déblayage d\'obstacles avec primes'],
      },
    ],
    technical: [
      'Courbes d\'équilibrage pré-calculées dans le catalogue.',
      'La sauvegarde stocke les entrées du joueur, pas les sorties.',
    ],
  },

  // ───────────────────────── Applications métier & web ─────────────────────────
  {
    id: 'pickauto',
    name: 'PickAuto',
    tagline: 'ERP / DMS complet pour garages automobiles, de l\'atelier à la facture',
    description:
      'Logiciel de gestion de concession et d\'atelier : clients, véhicules, devis, ordres de réparation, factures, règlements, stock, fournisseurs, employés et planning. Une API .NET 10 en architecture en couches (71 contrôleurs, plus de 100 entités) et un front React 19 installable en PWA. Un seeder lit le Swagger pour générer des jeux de données.',
    kind: 'Application web — ERP métier',
    status: 'En développement actif',
    category: 'Applications métier & web',
    year: '2024–2026',
    platforms: ['Web (PWA)', 'Docker'],
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Quartz', 'React 19', 'TypeScript', 'Vite', 'Playwright'],
    accent: '#2563eb',
    highlights: [
      '71 contrôleurs REST versionnés et plus de 100 entités métier',
      'JWT RS256 avec rotation des clés, RBAC, CSP/HSTS, rate limiting, idempotence',
      'Environ 4 000 tests xUnit, tests visuels BackstopJS, Lighthouse CI et scan OWASP ZAP',
      'Seeder générique basé sur la description OpenAPI',
    ],
    featureGroups: [
      {
        title: 'Atelier & ventes',
        items: ['Devis et ordres de réparation', 'Factures et avoirs', 'Achat de véhicules d\'occasion', 'Remises et packs'],
      },
      {
        title: 'Clients & véhicules',
        items: ['Fiches client et société', 'Parc véhicules et immatriculation', 'Assurances et sinistres', 'Fidélité'],
      },
      {
        title: 'Gestion',
        items: ['Stock et entrepôts', 'Commandes fournisseurs', 'Règlements et échéanciers', 'Notes de frais et pointage'],
      },
      {
        title: 'Administration',
        items: ['RBAC par groupes', 'Journal d\'audit', 'Tâches planifiées : sauvegarde, purge RGPD, index', 'Exports PDF et Excel'],
      },
    ],
    technical: [
      'Clean architecture Api / Application / Domain / Infrastructure avec migrations EF.',
      'Concurrence optimiste via RowVersion et en-tête If-Match.',
      'Recherche globale sur un index SQL reconstruit par un job Quartz.',
      'Front découpé en une configuration par entité, au-dessus de la librairie maison lag-lib-react.',
      'Déploiement Docker + nginx, mise à jour du serveur par manifeste.',
    ],
  },
  {
    id: 'lag-lib-react',
    name: 'lag-lib-react',
    tagline: 'Une librairie de composants React complète, testée et publiée sur npm',
    description:
      'Plus de 50 familles de composants React — grilles de données, planning, concepteur d\'entrepôt, visionneuse de documents, sélecteur d\'adresse — accompagnées de services transverses : authentification JWT, permissions, i18n, thèmes, stockage et client HTTP. Publiée sur npm sous @firestorm49/lag-lib-react et documentée sous Storybook.',
    kind: 'Librairie',
    status: 'Stable',
    category: 'Applications métier & web',
    year: '2025–2026',
    platforms: ['Web'],
    stack: ['React', 'TypeScript', 'styled-components', 'Rollup', 'Jest', 'Storybook'],
    accent: '#0ea5e9',
    repo: 'https://github.com/Firestorm49/lag-lib-react',
    highlights: [
      'Plus de 50 familles de composants, de Button à WarehouseDesigner',
      'Services intégrés : Auth JWT avec refresh proactif, permissions, i18n, thèmes',
      'Publiée sur npm avec versionnage automatique',
      'Générateurs plop et icônes générées au build',
    ],
    featureGroups: [
      {
        title: 'Composants',
        items: ['DataGrid, Table, GroupRowList', 'Schedule, Splitter, Drawer, Popup', 'DocumentViewer, Uploader', 'AddressPicker, WarehouseDesigner'],
      },
      {
        title: 'Services',
        items: ['AuthProvider (login, refresh, anti open-redirect)', 'PermissionProvider et RequirePermission', 'LanguageProvider (fichier ou API)', 'Hooks localStorage, sessionStorage et IndexedDB'],
      },
      {
        title: 'Outillage',
        items: ['Storybook', 'Jest + Testing Library', 'Build Rollup ESM/CJS + types', 'Sonar et dependency-check'],
      },
    ],
    technical: [
      'Build Rollup double ESM/CJS avec déclarations TypeScript et CSS extrait.',
      'Refresh JWT proactif avec déduplication des rafraîchissements concurrents.',
      'File de requêtes HTTP priorisée avec intercepteurs requête/réponse.',
    ],
  },

  // ───────────────────────── Outils de bureau ─────────────────────────
  {
    id: 'focus-guard',
    name: 'Focus Guard',
    tagline: 'Le garde-fou de tes soirées : planifier, relancer, mesurer le prévu contre le réel',
    description:
      'Application Windows qui calcule un planning de soirées et de week-ends à partir des disponibilités, des activités, de leurs poids et de leurs seuils. Une popup au premier plan signale quand changer d\'activité, le réel est tracé et comparé au prévu. Un dashboard web local fournit rapports, exports PDF et un modèle prédictif avec recommandations applicables en un clic.',
    kind: 'Application de bureau',
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', '.NET 10', 'WPF', 'ASP.NET Core', 'EF Core', 'SQLite', 'React 19', 'TypeScript', 'Python'],
    accent: '#db2777',
    repo: 'https://github.com/Firestorm49/focus-guard',
    highlights: [
      'Architecture hexagonale Domain / Application / Infrastructure / Api',
      'CI exigeante : warnings bloquants, Sonar, Semgrep, Grype, OWASP ZAP, couverture ≥ 80 %',
      'Modèle prédictif Python intégré',
      'Chaîne d\'approvisionnement épinglée : actions par SHA, lockfiles figés',
    ],
    featureGroups: [
      {
        title: 'Planification',
        items: ['Planning calculé', 'Poids, seuils et dette par activité', 'Choses prévues', 'Recalcul à la demande'],
      },
      {
        title: 'Suivi',
        items: ['Popups multi-écrans', 'Activité en cours', '« Je vais dormir »', 'Frises prévu / réel', 'Corrections protégées par mot de passe'],
      },
      {
        title: 'Rapports',
        items: ['Bilans hebdomadaire et mensuel', 'Export PDF', 'Graphiques lisibles pour les daltoniens', 'Prédiction d\'écart et recommandations'],
      },
    ],
    technical: [
      'Moteur de popups à battement de 15 s, qui survit à une erreur.',
      'API locale sur 127.0.0.1 avec filtrage des hôtes, en-têtes de sécurité et CSRF.',
      'Tests d\'intégration sur un vrai SQLite en mémoire avec une horloge simulée.',
      'Écritures sensibles (activités, dette, réglages, recalculs) refusées en 401 sans session administrateur ; mot de passe haché en PBKDF2-SHA256, verrouillage après 5 échecs.',
      'Premier mot de passe protégé par un code de configuration à usage unique, transmis par l\'application de bureau dans le fragment d\'URL.',
      '307 tests .NET (97 % des lignes), 137 tests front, 38 tests Python ; release Desktop + Server publiée par la CI sur étiquette.',
    ],
  },
  {
    id: 'dev-project-hub',
    name: 'Dev Project Hub',
    tagline: 'Le tableau de bord de tous les projets du poste, sans rien recopier',
    description:
      'Application de bureau qui centralise les projets de développement : dépôts, conteneurs Docker, ports, CI, sprint, documentation et secrets. Elle ne stocke que des références et relit tout le reste à la source à chaque affichage. Un CLI partage le même moteur pour l\'intégration continue.',
    kind: 'Application de bureau + CLI',
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows', 'Linux'],
    stack: ['Rust', 'Tauri 2', 'React', 'TypeScript', 'gix', 'bollard', 'Argon2'],
    accent: '#0f766e',
    repo: 'https://github.com/Firestorm49/ArchiLagCore',
    highlights: [
      'Moteur testable sans système, derrière une abstraction de fichiers',
      'Détection des conflits de ports selon l\'image et le tag, par hôte',
      'Coffre de secrets partagé, sans aucune commande capable de renvoyer une valeur',
      'CLI avec codes de sortie prévus pour la CI',
    ],
    featureGroups: [
      {
        title: 'Projets',
        items: ['Manifestes et workspaces VS Code', 'Détection des technologies', 'Rattachement des conteneurs par 4 preuves', 'Choix de l\'éditeur'],
      },
      {
        title: 'Opérations',
        items: ['Pilotage Docker et compose', 'Consoles docker exec et SSH', 'Pipelines CI', 'Client d\'API OpenAPI'],
      },
      {
        title: 'Organisation',
        items: ['Board de sprint (import JiraLite)', 'Alertes avec empreinte', 'Lecteur Markdown', 'Architecte de projet'],
      },
    ],
    technical: [
      'Installeur Windows (NSIS), outil en ligne de commande et empreintes SHA-256 publiés par la CI sur étiquette.',
      'Workspace Cargo de 6 crates, 430 tests Rust, clippy sans avertissement ; commandes Tauri réparties en modules par domaine.',
      'Coffre chiffré Argon2id ; le type qui porte une valeur secrète n\'est pas sérialisable.',
      'Écriture atomique (fichier temporaire puis rename) et capabilities Tauri minimales.',
      'Une alerte « résolue » est masquée par empreinte et revient si le code change.',
    ],
  },
  {
    id: 'project-control-center',
    name: 'Project Control Center',
    tagline: 'Un statut ne s\'écrit pas, il se calcule à partir de preuves',
    description:
      'Application qui pilote le cycle de vie des projets — étapes, portes, règles, contrôles de conformité, décisions et dérogations — à partir d\'un référentiel TOML versionné. Elle mesure ce qui se mesure, enregistre les jugements humains et génère le prompt de correction à envoyer à une session d\'IA ouverte dans le bon dossier.',
    kind: 'Application locale + CLI',
    status: 'Fonctionnel',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows', 'Linux', 'macOS'],
    stack: ['Rust', 'TOML', 'HTML/JS', 'Python (tests e2e)'],
    accent: '#334155',
    highlights: [
      'Statuts calculés à partir de preuves, avec seulement deux exceptions tracées',
      '140 critères et 32 règles extraits des sources réelles, chacun avec sa source',
      'Index SQLite jetable, reconstruit à l\'identique',
      'Pont vers les sessions IA : briefing et CLAUDE.md générés par projet',
    ],
    featureGroups: [
      {
        title: 'Gouvernance',
        items: ['Portes d\'étapes', 'Dépendances et blocages', 'Péremption des preuves', 'Dérogations'],
      },
      {
        title: 'Mesure',
        items: ['Commande pcc mesurer', 'Jugements de session', 'KPI « règles sans contrôle »', 'Rapports et export'],
      },
      {
        title: 'Intégration',
        items: ['pcc corriger génère le prompt de correction', 'Ouverture d\'un terminal dans le projet', 'Code de sortie 1 en CI'],
      },
    ],
    technical: [
      'Serveur HTTP local écrit sans framework, écoute sur localhost uniquement.',
      'Noyau sans entrées/sorties, derrière une abstraction de source de fichiers.',
      'Écriture atomique avec relecture avant rename.',
      'Gabarits de cycle de vie : jeu LagRift, plateforme, outil.',
    ],
  },
  {
    id: 'perf-once-secu-net',
    name: 'PerfOnceSecuNet',
    tagline: 'Lighthouse + ZAP en une application : scores de performance et de sécurité d\'une application web',
    description:
      'Application WPF qui se branche sur une application web cible, capture tout son trafic via un proxy MITM local et un spider, puis calcule des scores sur 100 par catégorie, façon Lighthouse, avec des recommandations concrètes : appels N+1, en-têtes de sécurité manquants, bundles trop lourds, DNS mal configuré. Des tests actifs et des tests de charge complètent l\'analyse passive.',
    kind: 'Application de bureau',
    status: 'En développement actif',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', '.NET 10', 'WPF', 'CommunityToolkit.Mvvm', 'AngleSharp', 'EF Core', 'SQLite', 'WebView2', 'xUnit'],
    accent: '#dc2626',
    repo: 'https://github.com/Firestorm49/PerfOnceSecuNet',
    highlights: [
      'Proxy MITM local + spider BFS : capture du crawl et de la navigation manuelle',
      '61 audits passifs : performance, sécurité, accessibilité, SEO, DNS/TLS',
      'Tests actifs SQLi / XSS / CSRF / ports, derrière une confirmation obligatoire',
      'Tests de charge Load / Stress / Spike / Endurance, historique et comparaison',
    ],
    featureGroups: [
      {
        title: 'Capture',
        items: ['Proxy HTTPS local avec certificat racine utilisateur', 'Option proxy système', 'Spider avec périmètre, profondeur et pages max', 'Vues Network et Routes'],
      },
      {
        title: 'Audits performance',
        items: ['N+1, doublons, pagination manquante', 'Compression, cache, poids des bundles', 'LCP / FCP / CLS / TBT mesurés via WebView2'],
      },
      {
        title: 'Audits sécurité',
        items: ['En-têtes, cookies, CORS, contenu mixte', 'Source maps et fichiers sensibles exposés', 'Certificats et TLS', 'SPF / DMARC / DKIM, bibliothèques JS vulnérables (OSV)'],
      },
      {
        title: 'Rapports',
        items: ['Scores sur 100 par catégorie', 'Recommandations triées par sévérité', 'Comparaison de sessions', 'Export JSON et HTML'],
      },
    ],
    technical: [
      'Architecture Core / Persistence / App, injection de dépendances via Generic Host et MVVM.',
      'Audits enfichables qui renvoient un score normalisé de 0 à 1, agrégé en score pondéré.',
      'Environ 3 700 lignes de tests xUnit.',
    ],
  },
  {
    id: 'read-md-full',
    name: 'ReadMdFull',
    tagline: 'Lecteur de documentation Markdown plein écran, avec arborescence, sommaire et recherche',
    description:
      'Application Windows qui transforme un dossier de fichiers .md en documentation navigable : arborescence triée naturellement, rendu soigné dans WebView2, sommaire latéral et liens entre documents qui s\'ouvrent dans l\'application, à la bonne ancre. Pensée pour les dossiers docs/ et les wikis faits de dizaines de fiches.',
    kind: 'Application de bureau',
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['C#', '.NET 10', 'WPF', 'Markdig', 'WebView2', 'xUnit'],
    accent: '#4f46e5',
    highlights: [
      'Liens internes ouverts dans l\'application, cibles manquantes signalées',
      'Recherche plein texte sur tout le dossier, avec extraits et surlignage',
      'Sommaire qui suit le défilement',
      'Rechargement automatique quand un fichier change',
    ],
    featureGroups: [
      {
        title: 'Navigation',
        items: ['Arborescence récursive, tri naturel, README en tête', 'Dossiers techniques ignorés', 'Historique précédent / suivant', 'Dossiers récents'],
      },
      {
        title: 'Rendu',
        items: ['Tableaux à en-tête collant', 'Code coloré avec bouton Copier', 'Thème clair / sombre', 'Images relatives via un hôte virtuel'],
      },
    ],
    technical: [
      'Sécurité en profondeur : HTML brut désactivé, CSP stricte avec empreinte du script, navigation limitée à l\'hôte virtuel, et chaque message de la page revalidé côté C# (schémas, chemins sous la racine, extensions exécutables refusées).',
      '254 tests xUnit sur le rendu et les règles de sécurité, CI Windows et exécutable autonome publié.',
      'Les liens sont réécrits puis renvoyés par postMessage à WPF, ce qui garde historique, arbre et recherche cohérents.',
      'Images servies par un mappage d\'hôte virtuel WebView2, sans exposer le disque.',
      'Publication en exécutable unique.',
    ],
  },
  {
    id: 'linux-compat-scanner',
    name: 'Linux Compat Scanner',
    tagline: 'Inventorie vos logiciels et jeux Windows et dit lesquels passeront sous Linux',
    description:
      'Application web locale qui inventorie tout ce qui est installé sur un PC Windows — registre, menu Démarrer, launchers de jeux, Microsoft Store — et confronte chaque application à une base hors ligne de 580 entrées : native Linux, équivalent, Wine/Proton ou Windows uniquement. Entièrement local, aucune requête sortante.',
    kind: 'Utilitaire',
    status: 'Stable',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['Windows'],
    stack: ['Python', 'Flask', 'HTML/CSS/JS', 'PowerShell'],
    accent: '#ca8a04',
    highlights: [
      '9 sources de détection, dont Steam, Epic, GOG, Battle.net, Riot, Xbox et Store',
      'Base de connaissances hors ligne de 580 logiciels et jeux',
      'Liens ProtonDB / AlternativeTo pour les applications non répertoriées',
      'Export CSV, mode CLI et mode démo',
    ],
    featureGroups: [
      {
        title: 'Détection',
        items: ['Registre HKLM/HKCU 32/64 bits filtré', 'Bibliothèques des launchers de jeux', 'Applications du Store', 'Dédoublonnage entre sources'],
      },
      {
        title: 'Analyse',
        items: ['6 statuts de compatibilité', 'Correspondance par regex à frontières de mot', 'Fiches de compatibilité des stores'],
      },
    ],
    technical: [
      'Classement fondé sur la source : un titre vu par un launcher est un jeu, rapproché par AppID Steam puis par nom exact avant tout match partiel.',
      'Serveur local protégé : contrôle du Host contre le DNS-rebinding, Origin et jeton anti-CSRF sur les POST, CSP stricte, export CSV neutralisant les formules.',
      '159 tests pytest et un test qui prouve l\'absence de toute requête sortante.',
      'Scan dans un thread, interface qui interroge l\'avancement.',
      'Lanceur qui crée l\'environnement Python au premier démarrage.',
    ],
  },
  {
    id: 'analyse-code-regle',
    name: 'AnalyseCodeRegle',
    tagline: 'Les conventions d\'architecture de l\'équipe, vérifiées à la compilation',
    description:
      'Paquet NuGet d\'analyseurs Roslyn qui impose des conventions d\'API ASP.NET Core et EF Core : clé, RowVersion et champs d\'audit sur les entités ; services asynchrones avec CancellationToken et pagination ; contrôleurs autorisés avec If-Match. Des correctifs automatiques remplacent les motifs manuels par des helpers.',
    kind: 'Librairie — analyseur Roslyn',
    status: 'Fonctionnel',
    category: 'Outils de bureau',
    year: '2026',
    platforms: ['.NET (multiplateforme)'],
    stack: ['C#', 'Roslyn', 'netstandard2.0', 'NuGet'],
    accent: '#6d28d9',
    highlights: [
      '14 règles d\'architecture et un catalogue de règles de remplacement',
      'Correctifs automatiques avec correction groupée (FixAll)',
      'Analyse concurrente, code généré ignoré',
      'Utilisé sur l\'API PickAuto',
    ],
    featureGroups: [
      {
        title: 'Règles',
        items: ['Entités : clé, RowVersion, audit', 'Services : asynchrone, CancellationToken, pagination', 'Contrôleurs : [ApiController], [Authorize], If-Match'],
      },
    ],
    technical: [
      'Identifiants de diagnostic centralisés et propriétés transmises au correctif.',
      'Compatible C# récent sur netstandard2.0.',
    ],
  },

  // ───────────────────────── IA & création ─────────────────────────
  {
    id: 'lagcraft-forge-studio',
    name: 'LagCraft Forge Studio',
    tagline: 'La forge à assistants IA, personnages, mondes et histoires — local-first, en Rust',
    description:
      'Client lourd Tauri 2 pour concevoir des artefacts IA — assistant, personnage, lieu, projet, histoire — à travers plusieurs modes, dont un jeu d\'exploration 2D/3D, et compiler leur prompt de façon déterministe sous les yeux de l\'utilisateur. Connecteurs Claude, OpenAI, Gemini et Ollama, clés au coffre du système, et ateliers images (ComfyUI), LoRA, 3D, montage et code en sandbox.',
    kind: 'Application de bureau',
    status: 'En développement actif',
    category: 'IA & création',
    year: '2026',
    platforms: ['Windows', 'Linux'],
    stack: ['Rust', 'Tauri 2', 'React 19', 'TypeScript', 'SQLite (FTS5)', 'three.js', 'zustand'],
    accent: '#f59e0b',
    repo: 'https://github.com/Firestorm49/lagcraft-forge-studio',
    highlights: [
      'Compilateur de prompt déterministe, compilé en direct',
      '5 types d\'artefacts et 4 modes de création, dont un jeu 2D/3D jouable',
      'Multi-fournisseurs IA, clés au coffre OS, aucun modèle codé en dur',
      'Cœur Rust testable sans Tauri (plus de 470 tests), porte de qualité en CI',
    ],
    featureGroups: [
      {
        title: 'Création',
        items: ['Hub avec recherche plein texte et corbeille', 'Modes Jeu / Chaudron / Stats', 'Vues Graphe, Process, Plan, Gantt'],
      },
      {
        title: 'IA',
        items: ['Connecteurs Claude, OpenAI, Gemini, Ollama', 'Chat et projets multi-assistants', 'Co-édition avec diff', 'Planification de tâches'],
      },
      {
        title: 'Ateliers',
        items: ['Images ComfyUI', 'LoRA (kohya, FluxGym)', 'Studio et modeleur 3D', 'Montage ffmpeg', 'Code en sandbox conteneur'],
      },
    ],
    technical: [
      'Workspace Cargo : cœur métier sans Tauri, 266 commandes IPC en façades fines.',
      '14 migrations SQLite versionnées et recherche FTS5.',
      'Sandbox code : conteneur jetable sans réseau, 512 Mo, 1 CPU.',
      'CSP restrictive, scan de secrets et CodeQL en CI, i18n en 6 langues.',
    ],
  },
  {
    id: 'multiverse-studio',
    name: 'Multiverse Studio',
    tagline: 'De l\'image validée à la LoRA du personnage, sur un GPU de 6 Go',
    description:
      'Chaîne de production locale qui transforme l\'image maîtresse d\'un personnage en dataset d\'entraînement puis en LoRA, en pilotant ComfyUI par son API : nettoyage par Qwen-Image-Edit, recadrages, masques, prompts de pose et de tenue, légendes, entraînement. Une application de bureau Tauri/React regroupe fiches, images, masques, prompts, scènes multi-personnages et une file d\'attente persistante.',
    kind: 'Pipeline IA + application de bureau',
    status: 'En développement actif',
    category: 'IA & création',
    year: '2026',
    platforms: ['Windows'],
    stack: ['Python', 'ComfyUI', 'Qwen-Image-Edit', 'SDXL / Illustrious', 'OpenCV', 'Tauri 2', 'Rust', 'React 18', 'TypeScript'],
    accent: '#e11d48',
    highlights: [
      'Pipeline générique : aucun personnage écrit en dur, tout vient de la fiche JSON',
      'ComfyUI voit le projet par jonctions et liens physiques, sans copie de fichiers',
      'File d\'attente persistante avec journal en direct',
      '76 visuels de personnages et créatures validés',
    ],
    featureGroups: [
      {
        title: 'Préparation',
        items: ['Nettoyage IA des armes et objets', 'Recadrage portrait / taille / américain', '4 masques automatiques avec détection de visage', 'Planche de contrôle'],
      },
      {
        title: 'Dataset & LoRA',
        items: ['62 prompts paramétrés par genre', 'Génération test puis complète', 'Légendes automatiques', 'Entraînement et versions'],
      },
      {
        title: 'Studio',
        items: ['Liste et fiche des personnages', 'Éditeur de masques', 'Galerie et régénération ciblée', 'Scènes multi-LoRA'],
      },
    ],
    technical: [
      'Workflows lancés via /prompt puis suivis sur /history ; sorties récupérées par déplacement.',
      'Backend Rust qui diffuse la sortie des scripts ligne par ligne et écrit les fichiers de façon atomique.',
      'Optimisé pour 6 Go de VRAM : Lightning 4 steps, fp8, mégapixels réglables.',
    ],
  },
  {
    id: 'multiverse-story-studio',
    name: 'Multiverse Story Studio',
    tagline: 'La bible narrative d\'un multivers, dans la poche et hors ligne',
    description:
      'Application Android hors ligne pour bâtir et tenir à jour l\'univers d\'une saga : personnages, arcs, événements, lieux, objets, cosmologie, relations et arbres généalogiques. Une analyse de texte locale propose fiches, relations et événements à valider, et un audit signale les références cassées. Données en SQLite, export JSON, Markdown ou PDF.',
    kind: 'Application mobile',
    status: 'Fonctionnel',
    category: 'IA & création',
    year: '2026',
    platforms: ['Android 8.0+'],
    stack: ['Java 17', 'Android WebView', 'SQLite', 'JavaScript', 'Gradle', 'GitHub Actions'],
    accent: '#059669',
    highlights: [
      '100 % hors ligne : aucune permission Internet',
      'Analyse narrative heuristique avec accord de genre et confiance justifiée',
      'Chronologie à deux axes : ordre de l\'histoire et ordre de visionnage',
      '46 tests automatisés et tests rapides de l\'interface',
    ],
    featureGroups: [
      {
        title: 'Registres',
        items: ['Personnages, peuples, factions', 'Lieux, objets, pouvoirs', 'Événements, arcs, épisodes, scènes', 'Catégories personnalisées'],
      },
      {
        title: 'Cohérence',
        items: ['Relations typées', 'Arbres généalogiques multiples', 'Audit explicable', 'Réparation des anciens exports'],
      },
      {
        title: 'Données',
        items: ['SQLite transactionnel', 'Export JSON, Markdown, PDF', 'Import validé avec confirmation'],
      },
    ],
    technical: [
      'Hôte WebView natif avec un pont JavaScript limité à une liste blanche.',
      'Interface modulaire, un fichier JS par écran, design tokens en CSS.',
      'CI qui produit l\'APK signé, son SHA256 et la release GitHub.',
    ],
  },
  {
    id: 'jarvis-desktop',
    name: 'Jarvis Desktop',
    tagline: 'Jarvis en application de bureau résidente, discrète dans la barre des tâches',
    description:
      'Coquille Tauri v2 en Rust qui transforme l\'interface web de Jarvis en vraie application Windows. Elle démarre le serveur Python et Ollama seulement s\'ils ne tournent pas déjà, affiche un écran d\'attente jusqu\'à ce que le serveur réponde, et le relance automatiquement s\'il s\'arrête.',
    kind: 'Application de bureau',
    status: 'Fonctionnel',
    category: 'IA & création',
    year: '2026',
    platforms: ['Windows'],
    stack: ['Rust', 'Tauri 2', 'WebView2', 'NSIS'],
    accent: '#38bdf8',
    highlights: [
      'Mode résident : fermer la fenêtre ne quitte pas',
      'Superviseur qui relance le serveur et recharge la page',
      'Arrêt de tout l\'arbre de processus à la fermeture',
    ],
    featureGroups: [
      {
        title: 'Intégration Windows',
        items: ['Icône et menu dans la zone de notification', 'Démarrage avec la session', 'Instance unique', 'Aucune console visible'],
      },
    ],
    technical: [
      'Charge le serveur local en même origine que l\'API : ni réécriture CORS ni WebSocket à gérer.',
      'Sonde de santé HTTP écrite à la main sur TcpStream, sans dépendance.',
      'Permissions IPC minimales.',
    ],
  },
  {
    id: 'jarvis-os',
    name: 'Jarvis OS (contribution)',
    tagline: 'Assistant IA local texte et voix — fork enrichi d\'une boucle vocale hors ligne',
    description:
      'Contribution au projet open source Jarvis OS (AGPL, auteur Barthélemy Houot), un assistant personnel IA auto-hébergé. Le fork ajoute une boucle vocale entièrement locale (clap → transcription Whisper → LLM Ollama → voix Piper) diffusée phrase par phrase, un agent web Playwright et des outils de pilotage de Windows.',
    kind: 'Contribution open source',
    status: 'Contribution open source',
    category: 'IA & création',
    year: '2026',
    platforms: ['Windows'],
    stack: ['Python 3.11', 'FastAPI', 'faster-whisper', 'Piper', 'Ollama', 'Playwright'],
    accent: '#64748b',
    repo: 'https://github.com/Firestorm49/jarvis-OS',
    highlights: [
      'Boucle vocale 100 % locale déclenchée par un clap',
      'Synthèse en pipeline : Jarvis parle dès la première phrase générée',
      'Agent web Playwright et outils Windows',
    ],
    featureGroups: [
      {
        title: 'Apports du fork',
        items: ['Détection de clap', 'Transcription faster-whisper', 'Synthèse Piper phrase par phrase', 'Repli automatique du LLM local'],
      },
    ],
    technical: [
      'Pipeline LLM → TTS en streaming pour réduire la latence perçue.',
      'Outils exposés via un contrat Tool / ToolResult commun au projet amont.',
    ],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}
