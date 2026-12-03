<script setup lang="ts">
import { RouterLink } from 'vue-router';
import Icone from './Icone.vue';

defineProps<{ precedent?: { nom: string; lien: string }; suivant?: { nom: string; lien: string } }>();
</script>

<template>
  <nav class="navprojets" aria-label="Autres projets">
    <RouterLink v-if="precedent" :to="precedent.lien" class="navprojets__lien">
      <span class="navprojets__sens"><Icone nom="CaretPrev" :taille="14" />Projet précédent</span>
      <span class="navprojets__nom">{{ precedent.nom }}</span>
    </RouterLink>
    <RouterLink v-if="suivant" :to="suivant.lien" class="navprojets__lien navprojets__lien--suivant">
      <span class="navprojets__sens">Projet suivant<Icone nom="CaretLast" :taille="14" /></span>
      <span class="navprojets__nom">{{ suivant.nom }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.navprojets { display: grid; grid-template-columns: 1fr 1fr; gap: var(--e-4); border-top: 2px solid var(--texte); padding-top: var(--e-4); }
.navprojets__lien { display: grid; gap: var(--e-1); padding: var(--e-3) 0; border-radius: var(--r-1); text-decoration: none; }
.navprojets__lien:hover .navprojets__nom { color: var(--accent); }
.navprojets__lien--suivant { text-align: right; grid-column: 2; }
.navprojets__sens { display: inline-flex; align-items: center; gap: 6px; font-size: var(--t-xs); color: var(--texte-2); }
.navprojets__lien--suivant .navprojets__sens { justify-content: flex-end; }
.navprojets__nom { font: var(--g-fort) var(--t-l) var(--police-titre); }
</style>
