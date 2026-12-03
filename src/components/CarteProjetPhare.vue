<script setup lang="ts">
import { RouterLink } from 'vue-router';
import StatutProjet from './StatutProjet.vue';
import EcranAFournir from './EcranAFournir.vue';
import ListeTechno from './ListeTechno.vue';

defineProps<{
  nom: string;
  type: string;
  statut: string;
  accroche: string;
  pointsForts: string[];
  techno: string[];
  capture: string;
  legendeCapture?: string;
  lien: string;
  annee: string;
}>();
</script>

<template>
  <div class="phare-zone">
  <article class="phare">
    <RouterLink :to="lien" class="phare__capture" :aria-label="`Ouvrir la fiche ${nom}`">
      <img v-if="capture" :src="capture" :alt="`Écran de ${nom}`" loading="lazy" />
      <EcranAFournir v-else :legende="legendeCapture ?? ''" />
    </RouterLink>
    <div class="phare__corps">
      <div class="phare__tete">
        <h3><RouterLink :to="lien">{{ nom }}</RouterLink></h3>
        <StatutProjet :statut="statut" />
      </div>
      <p class="phare__type">{{ type }}, {{ annee }}</p>
      <p class="phare__accroche">{{ accroche }}</p>
      <ul class="phare__points">
        <li v-for="p in pointsForts.slice(0, 3)" :key="p">{{ p }}</li>
      </ul>
      <ListeTechno :techno="techno" />
    </div>
  </article>
  </div>
</template>

<style scoped>
.phare-zone { container-type: inline-size; }
.phare {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  background: var(--surface);
  border: 1px solid var(--bordure);
  border-radius: var(--r-2);
  overflow: hidden;
}
.phare__capture {
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--surface-2);
  border-right: 1px solid var(--bordure);
  aspect-ratio: 16 / 10;
  overflow: hidden;
}
.phare__capture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top left;
  transition: transform 400ms var(--courbe);
}
.phare__capture:hover img { transform: scale(1.02); }
.phare__corps { display: flex; flex-direction: column; gap: var(--e-3); padding: var(--e-5); }
.phare__tete { display: flex; align-items: baseline; justify-content: space-between; gap: var(--e-3); flex-wrap: wrap; }
.phare h3 { font-size: var(--t-xl); }
.phare h3 a { text-decoration: none; }
.phare h3 a:hover { text-decoration: underline; text-underline-offset: 4px; }
.phare__type { font-size: var(--t-s); color: var(--texte-2); }
.phare__accroche { font-size: var(--t-m); }
.phare__points { padding-left: 1.1em; font-size: var(--t-s); color: var(--texte-2); display: grid; gap: var(--e-1); }
.phare__points li::marker { color: var(--accent); }
.phare :deep(.techno) { margin-top: auto; padding-top: var(--e-3); border-top: 1px solid var(--bordure); }
@container (max-width: 720px) {
  .phare { grid-template-columns: 1fr; }
  .phare__capture { border-right: 0; border-bottom: 1px solid var(--bordure); }
}
</style>
