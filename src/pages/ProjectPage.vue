<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { tousLesProjets, trouverProjet } from '@/data/phares';
import EnTeteFiche from '@/components/EnTeteFiche.vue';
import Galerie from '@/components/Galerie.vue';
import Fonctionnalites from '@/components/Fonctionnalites.vue';
import Architecture from '@/components/Architecture.vue';
import NotesTechniques from '@/components/NotesTechniques.vue';
import NavigationProjets from '@/components/NavigationProjets.vue';
import ListeTechno from '@/components/ListeTechno.vue';
import Introuvable from './Introuvable.vue';

const route = useRoute();
const projet = computed(() => trouverProjet(String(route.params.id)));
const voisins = computed(() => {
  const i = tousLesProjets.findIndex((p) => p.id === projet.value?.id);
  const lien = (j: number) => {
    const p = tousLesProjets[j];
    return p ? { nom: p.name, lien: `/projet/${p.id}` } : undefined;
  };
  return { precedent: lien(i - 1), suivant: lien(i + 1) };
});
const extensions = computed(() =>
  projet.value?.subComponents?.items.map((s) => ({ title: s.name, items: [s.summary, ...s.details] })) ?? [],
);
</script>

<template>
  <Introuvable v-if="!projet" />
  <main v-else class="fiche">
    <EnTeteFiche
      :nom="projet.name"
      :accroche="projet.tagline"
      :type="projet.kind"
      :plateformes="projet.platforms"
      :annee="projet.year"
      :statut="projet.status"
      :categorie="projet.category"
    />

    <Galerie v-if="projet.captures?.length" :key="projet.id" :captures="projet.captures" />

    <section class="bloc" aria-labelledby="presentation-titre">
      <h2 id="presentation-titre">Présentation</h2>
      <div class="bloc__corps">
        <p class="fiche__texte">{{ projet.description }}</p>
        <ul class="fiche__points">
          <li v-for="h in projet.highlights" :key="h">{{ h }}</li>
        </ul>
        <ListeTechno :techno="projet.stack" />
      </div>
    </section>

    <section class="bloc" aria-labelledby="fonctions-titre">
      <h2 id="fonctions-titre">Fonctionnalités</h2>
      <Fonctionnalites class="bloc__corps" :groupes="projet.featureGroups" :ouverts="1" />
    </section>

    <section v-if="extensions.length" class="bloc" aria-labelledby="extensions-titre">
      <h2 id="extensions-titre">{{ projet.subComponents?.title ?? 'Extensions' }}</h2>
      <Fonctionnalites class="bloc__corps" :groupes="extensions" :ouverts="0" />
    </section>

    <section v-if="projet.couches?.length" class="bloc" aria-labelledby="archi-titre">
      <h2 id="archi-titre">Architecture</h2>
      <Architecture class="bloc__corps" :couches="projet.couches" />
    </section>

    <section v-if="projet.technical.length" class="bloc" aria-labelledby="notes-titre">
      <h2 id="notes-titre">Notes techniques</h2>
      <NotesTechniques class="bloc__corps" :notes="projet.technical" />
    </section>

    <NavigationProjets :precedent="voisins.precedent" :suivant="voisins.suivant" />
  </main>
</template>

<style scoped>
.fiche { display: grid; gap: var(--e-7); padding: var(--e-6) var(--marge-page) var(--e-7); }
.bloc { display: grid; grid-template-columns: 12rem minmax(0, 1fr); gap: var(--e-5); align-items: start; }
.bloc > h2 { font-size: var(--t-l); padding-top: var(--e-3); }
.bloc__corps { min-width: 0; }
.bloc > .bloc__corps:not(div) { grid-column: 2; }
.fiche__texte { max-width: 70ch; font-size: var(--t-m); }
.fiche__points { margin: var(--e-4) 0; padding-left: 1.1em; display: grid; gap: var(--e-2); font-size: var(--t-s); color: var(--texte-2); max-width: 75ch; }
.fiche__points li::marker { color: var(--accent); }
div.bloc__corps { display: grid; gap: 0; }
@media (max-width: 860px) {
  .bloc { grid-template-columns: 1fr; gap: var(--e-3); }
  .bloc > .bloc__corps:not(div) { grid-column: 1; }
  .bloc > h2 { padding-top: 0; }
}
</style>
