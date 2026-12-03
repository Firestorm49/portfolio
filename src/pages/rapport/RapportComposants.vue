<script setup lang="ts">
import { projects } from '@/data/projects';
import { relaisHub as rh } from '@/data/relaisHub';
import BarreHaut from '@/components/BarreHaut.vue';
import PiedDePage from '@/components/PiedDePage.vue';
import Presentation from '@/components/Presentation.vue';
import CarteProjetPhare from '@/components/CarteProjetPhare.vue';
import Catalogue from '@/components/Catalogue.vue';
import StatutProjet from '@/components/StatutProjet.vue';
import ListeTechno from '@/components/ListeTechno.vue';
import EtatVide from '@/components/EtatVide.vue';
import EnTeteFiche from '@/components/EnTeteFiche.vue';
import Galerie from '@/components/Galerie.vue';
import Visionneuse from '@/components/Visionneuse.vue';
import Fonctionnalites from '@/components/Fonctionnalites.vue';
import Architecture from '@/components/Architecture.vue';
import NotesTechniques from '@/components/NotesTechniques.vue';
import NavigationProjets from '@/components/NavigationProjets.vue';
import Parcours from '@/components/Parcours.vue';
import Contact from '@/components/Contact.vue';
import Bouton from '@/components/Bouton.vue';
import ChampRecherche from '@/components/ChampRecherche.vue';
import ListeDeroulante from '@/components/ListeDeroulante.vue';
import GroupeSegmente from '@/components/GroupeSegmente.vue';
import Notification from '@/components/Notification.vue';
import DepotPrive from '@/components/DepotPrive.vue';
import Infobulle from '@/components/Infobulle.vue';

const lfm = projects[0];
const options = [
  { valeur: 'a', texte: 'Tous' },
  { valeur: 'b', texte: 'Jeux' },
  { valeur: 'c', texte: 'Métier et web' },
  { valeur: 'd', texte: 'Bureau' },
  { valeur: 'e', texte: 'IA et création' },
];
const etapes = [
  { periode: '[années]', poste: '[Intitulé du poste]', lieu: '[Entreprise, ville]', resume: '[Deux lignes sur ce que tu y as fait, avec un résultat chiffré si possible.]', techno: '[technologies]' },
  { periode: '[années]', poste: '[Intitulé du poste]', lieu: '[Entreprise, ville]', resume: '[Deux lignes sur ce que tu y as fait.]', techno: '[technologies]' },
];
</script>

<template>
  <main class="rapport">
    <section id="f01" class="fiche"><div class="scene" style="width: 1200px"><BarreHaut actif="projets" /></div></section>
    <section id="f02" class="fiche"><div class="scene" style="width: 390px; height: 300px"><BarreHaut actif="projets" menu-ouvert /></div></section>
    <section id="f03" class="fiche"><div class="scene" style="width: 1200px"><PiedDePage /></div></section>
    <section id="f04" class="fiche"><div class="scene" style="width: 1200px"><Presentation :nb-projets="projects.length" /></div></section>
    <section id="f05" class="fiche">
      <div class="scene pad" style="width: 1140px">
        <CarteProjetPhare :nom="rh.nom" :type="rh.type" :statut="rh.statut" :accroche="rh.accroche" :points-forts="rh.pointsForts" :techno="rh.techno" :capture="rh.captures[0].src" lien="/projet/relais-hub" :annee="rh.annee" />
      </div>
    </section>
    <section id="f06" class="fiche"><div class="scene pad" style="width: 1140px"><Catalogue :projets="projects" afficher="filtres" categorie="Outils de bureau" /></div></section>
    <section id="f07" class="fiche"><div class="scene pad" style="width: 1140px"><Catalogue :projets="projects" afficher="tableau" :limite="6" /></div></section>
    <section id="f08" class="fiche">
      <div class="scene pad rangee" style="width: 760px">
        <StatutProjet statut="Stable" /><StatutProjet statut="Fonctionnel" /><StatutProjet statut="En développement actif" /><StatutProjet statut="Prototype" />
      </div>
    </section>
    <section id="f09" class="fiche">
      <div class="scene pad pile" style="width: 640px"><ListeTechno :techno="rh.techno" /><ListeTechno :techno="lfm.stack" :max="3" /></div>
    </section>
    <section id="f10" class="fiche"><div class="scene pad" style="width: 640px"><EtatVide /></div></section>
    <section id="f11" class="fiche">
      <div class="scene pad" style="width: 1140px">
        <EnTeteFiche :nom="rh.nom" :accroche="rh.accroche" :type="rh.type" :plateformes="rh.plateformes" :annee="rh.annee" :statut="rh.statut" :categorie="rh.categorie" />
      </div>
    </section>
    <section id="f12" class="fiche"><div class="scene pad" style="width: 900px"><Galerie :captures="rh.captures" /></div></section>
    <section id="f13" class="fiche"><div class="scene" style="width: 1100px"><Visionneuse :captures="rh.captures" :ouverte-a="1" en-ligne /></div></section>
    <section id="f14" class="fiche"><div class="scene pad" style="width: 800px"><Fonctionnalites :groupes="rh.fonctionnalites" :ouverts="1" /></div></section>
    <section id="f15" class="fiche"><div class="scene pad" style="width: 800px"><Architecture :couches="rh.architecture" /></div></section>
    <section id="f16" class="fiche"><div class="scene pad" style="width: 800px"><NotesTechniques :notes="rh.notes" /></div></section>
    <section id="f17" class="fiche">
      <div class="scene pad" style="width: 900px">
        <NavigationProjets :precedent="{ nom: 'Lag File Manager', lien: '/' }" :suivant="{ nom: 'WorkspaceManager', lien: '/' }" />
      </div>
    </section>
    <section id="f18" class="fiche"><div class="scene pad" style="width: 900px"><Parcours :etapes="etapes" /></div></section>
    <section id="f19" class="fiche">
      <div class="scene pad" style="width: 800px; padding-bottom: 96px">
        <Contact courriel="ton.adresse@exemple.fr" github="https://github.com/Firestorm49" notif-visible />
      </div>
    </section>
    <section id="f20" class="fiche">
      <div class="scene pad grille-etats" style="width: 1040px">
        <span></span><span class="etat">Repos</span><span class="etat">Survol</span><span class="etat">Clavier</span><span class="etat">Désactivé</span>
        <span class="etat">Principal</span>
        <Bouton variante="principal" icone="Download">Télécharger le CV</Bouton>
        <Bouton variante="principal" icone="Download" data-force="hover">Télécharger le CV</Bouton>
        <Bouton variante="principal" icone="Download" data-force="focus-visible">Télécharger le CV</Bouton>
        <Bouton variante="principal" icone="Download" disabled>Télécharger le CV</Bouton>
        <span class="etat">Secondaire</span>
        <Bouton variante="secondaire" icone="Mail">Me contacter</Bouton>
        <Bouton variante="secondaire" icone="Mail" data-force="hover">Me contacter</Bouton>
        <Bouton variante="secondaire" icone="Mail" data-force="focus-visible">Me contacter</Bouton>
        <Bouton variante="secondaire" icone="Mail" disabled>Me contacter</Bouton>
        <span class="etat">Discret</span>
        <Bouton variante="discret" icone="Copy">Copier</Bouton>
        <Bouton variante="discret" icone="Copy" data-force="hover">Copier</Bouton>
        <Bouton variante="discret" icone="Copy" data-force="focus-visible">Copier</Bouton>
        <Bouton variante="discret" icone="Copy" disabled>Copier</Bouton>
        <span class="etat">Icône seule</span>
        <Bouton variante="discret" icone="ModeLoghtDark" seule-icone libelle="Changer de thème" />
        <Bouton variante="discret" icone="ModeLoghtDark" seule-icone libelle="Changer de thème" data-force="hover" />
        <Bouton variante="discret" icone="ModeLoghtDark" seule-icone libelle="Changer de thème" data-force="focus-visible" />
        <Bouton variante="discret" icone="ModeLoghtDark" seule-icone libelle="Changer de thème" disabled />
      </div>
    </section>
    <section id="f21" class="fiche">
      <div class="scene pad grille-champs" style="width: 900px">
        <span class="etat">Vide</span><span class="etat">Clavier</span><span class="etat">Rempli</span>
        <ChampRecherche libelle="Rechercher un projet" indication="Nom, technologie…" />
        <ChampRecherche libelle="Rechercher un projet" indication="Nom, technologie…" data-force="focus-within" />
        <ChampRecherche libelle="Rechercher un projet" model-value="Tauri" />
      </div>
    </section>
    <section id="f22" class="fiche">
      <div class="scene pad rangee" style="width: 640px">
        <ListeDeroulante libelle="Technologie" model-value="" :options="[{ valeur: '', texte: 'Toutes' }, { valeur: 'TypeScript', texte: 'TypeScript' }]" />
        <ListeDeroulante libelle="Technologie" model-value="TypeScript" :options="[{ valeur: '', texte: 'Toutes' }, { valeur: 'TypeScript', texte: 'TypeScript' }]" data-force-in="select" />
      </div>
    </section>
    <section id="f23" class="fiche"><div class="scene pad" style="width: 640px"><GroupeSegmente libelle="Catégorie" model-value="c" :options="options" /></div></section>
    <section id="f24" class="fiche"><div class="scene pad" style="width: 420px"><Notification texte="Adresse copiée" :fixe="false" /></div></section>
    <section id="f25" class="fiche"><div class="scene pad" style="width: 520px; padding-top: 88px"><DepotPrive bulle-visible /></div></section>
    <section id="f26" class="fiche">
      <div class="scene pad" style="width: 420px; padding-top: 72px">
        <Infobulle texte="Changer de thème" visible><Bouton variante="discret" icone="ModeLoghtDark" seule-icone libelle="Changer de thème" /></Infobulle>
      </div>
    </section>
  </main>
</template>

<style>
.rapport { display: grid; gap: 40px; padding: 24px; }
.scene { background: var(--fond); }
.scene.pad { padding: 24px; }
.rangee { display: flex; gap: 32px; align-items: center; flex-wrap: wrap; }
.pile { display: grid; gap: 16px; }
.grille-etats { display: grid; grid-template-columns: 7rem repeat(4, max-content); gap: 16px 24px; align-items: center; }
.grille-champs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px 16px; }
.etat { font-size: 13px; color: var(--texte-2); }
</style>
