<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import type { Project } from '@/data/types';
import ChampRecherche from './ChampRecherche.vue';
import ListeDeroulante from './ListeDeroulante.vue';
import GroupeSegmente from './GroupeSegmente.vue';
import StatutProjet from './StatutProjet.vue';
import ListeTechno from './ListeTechno.vue';
import EtatVide from './EtatVide.vue';
import Icone from './Icone.vue';

const props = withDefaults(
  defineProps<{ projets: Project[]; recherche?: string; categorie?: string; limite?: number; afficher?: 'tout' | 'filtres' | 'tableau' }>(),
  { recherche: '', categorie: '', afficher: 'tout' },
);

const recherche = ref(props.recherche);
const categorie = ref(props.categorie);
const techno = ref('');
const tri = ref<{ col: 'name' | 'kind' | 'status' | 'year'; sens: 1 | -1 }>({ col: 'year', sens: -1 });

const categories = [
  { valeur: '', texte: 'Tous' },
  { valeur: 'Plateforme de jeux LagRift', texte: 'Jeux' },
  { valeur: 'Applications métier & web', texte: 'Métier et web' },
  { valeur: 'Outils de bureau', texte: 'Bureau' },
  { valeur: 'IA & création', texte: 'IA et création' },
];
const technos = computed(() => {
  const compte = new Map<string, number>();
  props.projets.forEach((p) => p.stack.forEach((s) => compte.set(s, (compte.get(s) ?? 0) + 1)));
  const top = [...compte.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]).map(([s]) => s);
  return [{ valeur: '', texte: 'Toutes' }, ...top.map((s) => ({ valeur: s, texte: s }))];
});

const lignes = computed(() => {
  const q = recherche.value.trim().toLowerCase();
  const r = props.projets.filter(
    (p) =>
      (!categorie.value || p.category === categorie.value) &&
      (!techno.value || p.stack.includes(techno.value)) &&
      (!q || `${p.name} ${p.tagline} ${p.stack.join(' ')}`.toLowerCase().includes(q)),
  );
  const { col, sens } = tri.value;
  r.sort((a, b) => String(a[col]).localeCompare(String(b[col]), 'fr') * sens);
  return props.limite ? r.slice(0, props.limite) : r;
});

function trier(col: typeof tri.value.col) {
  tri.value = tri.value.col === col ? { col, sens: tri.value.sens === 1 ? -1 : 1 } : { col, sens: 1 };
}
function ariaSort(col: string) {
  return tri.value.col === col ? (tri.value.sens === 1 ? 'ascending' : 'descending') : 'none';
}
function reinitialiser() {
  recherche.value = '';
  categorie.value = '';
  techno.value = '';
}
const colonnes = [
  { col: 'name', texte: 'Projet' },
  { col: 'kind', texte: 'Type' },
  { col: 'status', texte: 'Statut' },
  { col: 'year', texte: 'Année' },
] as const;
</script>

<template>
  <div class="catalogue">
    <div v-if="afficher !== 'tableau'" class="filtres" role="search">
      <ChampRecherche v-model="recherche" libelle="Rechercher un projet" indication="Nom, technologie…" class="filtres__recherche" />
      <GroupeSegmente v-model="categorie" libelle="Catégorie" :options="categories" />
      <ListeDeroulante v-model="techno" libelle="Technologie" :options="technos" />
    </div>
    <template v-if="afficher !== 'filtres'">
      <p class="catalogue__compte mono" aria-live="polite">{{ lignes.length }} projet{{ lignes.length > 1 ? 's' : '' }}</p>
      <table v-if="lignes.length" class="tableau">
        <thead>
          <tr>
            <th v-for="c in colonnes" :key="c.col" :aria-sort="ariaSort(c.col)" :class="`tableau__${c.col}`">
              <button type="button" @click="trier(c.col)">
                {{ c.texte }}
                <Icone
                  :nom="tri.col === c.col ? (tri.sens === 1 ? 'ChevronHaut' : 'ChevronBas') : 'Sort'"
                  :taille="12"
                  :class="{ 'tableau__tri--inactif': tri.col !== c.col }"
                />
              </button>
            </th>
            <th class="tableau__techno">Technologies</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in lignes" :key="p.id">
            <td class="tableau__name">
              <RouterLink :to="`/projet/${p.id}`">{{ p.name }}</RouterLink>
              <span>{{ p.tagline }}</span>
            </td>
            <td class="tableau__kind">{{ p.kind }}</td>
            <td class="tableau__status"><StatutProjet :statut="p.status" /></td>
            <td class="tableau__year mono">{{ p.year }}</td>
            <td class="tableau__techno"><ListeTechno :techno="p.stack" :max="3" /></td>
          </tr>
        </tbody>
      </table>
      <EtatVide v-else @reinitialiser="reinitialiser" />
    </template>
  </div>
</template>

<style scoped>
.catalogue { container-type: inline-size; }
.filtres { display: flex; flex-wrap: wrap; align-items: center; gap: var(--e-3); }
.filtres__recherche { flex: 1 1 240px; max-width: 340px; }
.catalogue__compte { margin: var(--e-4) 0 var(--e-2); font-size: var(--t-xs); color: var(--texte-2); }
.tableau { width: 100%; border-collapse: collapse; font-size: var(--t-s); }
.tableau th {
  text-align: left;
  font-weight: var(--g-fort);
  color: var(--texte-2);
  border-bottom: 2px solid var(--texte);
  padding: 0 var(--e-3) 0 0;
  white-space: nowrap;
}
.tableau th button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 0;
  background: none;
  min-height: 44px;
  padding: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.tableau th button:hover { color: var(--texte); }
.tableau th[aria-sort='ascending'],
.tableau th[aria-sort='descending'] { color: var(--texte); }
.tableau__tri--inactif { opacity: 0.5; }
.tableau td { padding: var(--e-3) var(--e-3) var(--e-3) 0; border-bottom: 1px solid var(--bordure); vertical-align: top; }
.tableau tbody tr { position: relative; }
.tableau tbody tr:hover { background: var(--surface); }
.tableau__name a::after { content: ""; position: absolute; inset: 0; }
.tableau__name a { font-weight: var(--g-fort); text-decoration: none; }
.tableau__name a:hover { text-decoration: underline; text-underline-offset: 3px; }
.tableau__name span { display: block; margin-top: 2px; color: var(--texte-2); max-width: 52ch; }
.tableau__kind { color: var(--texte-2); white-space: nowrap; }
.tableau__year { text-align: right; }
th.tableau__year { text-align: right; }
th.tableau__year button { flex-direction: row-reverse; }
.tableau td.tableau__year { padding-right: var(--e-5); }
th.tableau__year { padding-right: var(--e-5); }
@container (max-width: 720px) {
  .tableau thead { display: none; }
  .tableau tr { display: grid; grid-template-columns: 1fr auto; gap: var(--e-1) var(--e-3); padding: var(--e-3) 0; border-bottom: 1px solid var(--bordure); }
  .tableau td { border: 0; padding: 0; }
  .tableau__name { grid-column: 1 / -1; }
  .tableau__kind { grid-column: 1; }
  .tableau__year { grid-column: 2; grid-row: 2; }
  .tableau__status { grid-column: 1; }
  .tableau__techno { grid-column: 1 / -1; }
  .tableau td.tableau__year { padding-right: 0; }
}
</style>
