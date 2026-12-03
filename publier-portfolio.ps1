# Publie le portfolio sur GitHub Pages, en 3 étapes :
#   1. contrôle des secrets (Gitleaks) sur tout l'historique, avant que le dépôt devienne public ;
#   2. commit des changements, fusion dans main, envoi sur GitHub ;
#   3. dépôt rendu public (après confirmation), attente du workflow Publication, réglage de Pages sur gh-pages.
# S'arrête à la première erreur, sans rien forcer : pas de --force, pas de réécriture d'historique.

# Les erreurs se lisent aux codes de sortie : sous Windows PowerShell 5.1, 'Stop' ferait planter le script
# dès qu'un outil écrit sur sa sortie d'erreur, même quand il réussit.
$ErrorActionPreference = 'Continue'
Set-Location -LiteralPath $PSScriptRoot

$Depot   = 'Firestorm49/portfolio'
$Message = 'Refonte du portfolio pour les recruteurs'

function Etape($texte) { Write-Host ''; Write-Host "== $texte" -ForegroundColor Cyan }
function Ok($texte)    { Write-Host "   OK  $texte" -ForegroundColor Green }
function Arret($texte) { Write-Host ''; Write-Host "   ARRÊT : $texte" -ForegroundColor Red; exit 1 }
# Nom distinct de « git » : PowerShell ne distingue pas les majuscules, une fonction Git masquerait la commande.
function GitOuArret { & git.exe @args; if ($LASTEXITCODE -ne 0) { Arret "git $($args -join ' ') a échoué." } }

# ---------- 0. Outils ----------
Etape 'Outils'
foreach ($outil in 'git', 'gh', 'gitleaks') {
    if (-not (Get-Command $outil -ErrorAction SilentlyContinue)) {
        switch ($outil) {
            'gh'       { Arret 'gh (GitHub CLI) est absent : winget install GitHub.cli, puis gh auth login.' }
            'gitleaks' { Arret 'gitleaks est absent : winget install Gitleaks.Gitleaks (ou scoop install gitleaks).' }
            default    { Arret "$outil est absent." }
        }
    }
}
& gh auth status *> $null
if ($LASTEXITCODE -ne 0) { Arret 'gh n''est pas connecté : lance gh auth login.' }
Ok 'git, gh et gitleaks présents, gh connecté'

# ---------- 1. Commit local ----------
Etape 'Commit des changements (local, rien n''est encore envoyé)'
$branche = "$(& git.exe branch --show-current)".Trim()
if (-not $branche) { Arret 'aucune branche active (HEAD détaché).' }
GitOuArret add -A
& git.exe diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    GitOuArret commit -q -m $Message
    Ok "commit sur $branche"
} else {
    Ok 'rien à commiter'
}

# ---------- 2. Secrets ----------
Etape 'Gitleaks sur tout l''historique, toutes branches'
# « detect » existe dans toutes les versions 8 de Gitleaks ; il lit .gitleaksignore à la racine.
& gitleaks detect --source . --log-opts='--all' --redact --no-banner
switch ($LASTEXITCODE) {
    0       { Ok 'aucun secret trouvé' }
    1       { Arret 'Gitleaks a trouvé des secrets (liste au-dessus). Rien n''a été envoyé ; le dépôt reste privé. Révoque le secret et nettoie l''historique avant de relancer.' }
    default { Arret "Gitleaks n'a pas pu tourner (code $LASTEXITCODE)." }
}

# ---------- 3. Fusion dans main et envoi ----------
Etape 'Mise à jour de main et fusion'
GitOuArret fetch -q origin
if ($branche -ne 'main') {
    GitOuArret switch -q main
    GitOuArret pull -q --ff-only origin main
    & git.exe merge --no-ff -q $branche -m "Fusion de $branche dans main"
    if ($LASTEXITCODE -ne 0) {
        Arret "conflit en fusionnant $branche dans main. Règle-le (git status), commite, puis relance ce fichier. Pour annuler : git merge --abort."
    }
    Ok "$branche fusionnée dans main"
} else {
    GitOuArret pull -q --ff-only origin main
}
Etape 'Envoi de main sur GitHub'
GitOuArret push -q origin main
Ok 'main envoyée : le workflow Publication démarre'

# ---------- 4. Dépôt public ----------
Etape 'Visibilité du dépôt'
$visibilite = "$(& gh repo view $Depot --json visibility --jq '.visibility')".Trim()
if (-not $visibilite) { Arret "gh ne trouve pas le dépôt $Depot." }
if ($visibilite -ne 'PUBLIC') {
    Write-Host "   $Depot est $visibilite. Le rendre public montre tout son code et tout son historique." -ForegroundColor Yellow
    $reponse = Read-Host '   Rendre le dépôt public ? Tape OUI pour confirmer'
    if ($reponse -ne 'OUI') { Arret 'dépôt laissé privé. main est envoyée ; relance ce fichier quand tu veux publier.' }
    & gh repo edit $Depot --visibility public --accept-visibility-change-consequences
    if ($LASTEXITCODE -ne 0) { Arret 'gh n''a pas pu rendre le dépôt public.' }
    Ok 'dépôt public'
} else {
    Ok 'dépôt déjà public'
}

# ---------- 5. Workflow Publication ----------
Etape 'Attente du workflow Publication (branche gh-pages)'
$sha = "$(& git.exe rev-parse HEAD)".Trim()
$run = $null
for ($i = 0; $i -lt 30 -and -not $run; $i++) {
    Start-Sleep -Seconds 5
    $run = "$(& gh run list -R $Depot --workflow publication.yml --commit $sha --limit 1 --json databaseId --jq '.[0].databaseId' 2>$null)".Trim()
}
if (-not $run) { Arret 'le workflow Publication n''a pas démarré après 2 min 30. Regarde l''onglet Actions du dépôt.' }
& gh run watch $run -R $Depot --exit-status
if ($LASTEXITCODE -ne 0) { Arret "le workflow Publication a échoué : gh run view $run -R $Depot --log-failed" }
Ok 'site construit et poussé sur gh-pages'

# ---------- 6. Réglage de Pages ----------
Etape 'Réglage de GitHub Pages sur gh-pages'
& gh api "repos/$Depot/pages" *> $null
$methode = if ($LASTEXITCODE -eq 0) { 'PUT' } else { 'POST' }
& gh api -X $methode "repos/$Depot/pages" -f 'source[branch]=gh-pages' -f 'source[path]=/' *> $null
if ($LASTEXITCODE -ne 0) { Arret 'GitHub a refusé le réglage de Pages. Fais-le à la main : Settings > Pages > Deploy from a branch > gh-pages.' }
Ok 'Pages lit la branche gh-pages'

Write-Host ''
Write-Host '   Le site sera en ligne d''ici une à deux minutes :' -ForegroundColor Green
Write-Host '   https://firestorm49.github.io/portfolio/' -ForegroundColor Green
