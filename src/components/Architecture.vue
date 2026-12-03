<script setup lang="ts">
import type { Couche } from '@/data/types';

defineProps<{ couches: Couche[] }>();
</script>

<template>
  <ol class="archi">
    <li v-for="c in couches" :key="c.nom" class="archi__couche">
      <p class="archi__nom">{{ c.nom }}</p>
      <div class="archi__boite">
        <p class="archi__techno mono">{{ c.techno }}</p>
        <p class="archi__role">{{ c.role }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.archi { list-style: none; display: grid; gap: var(--e-5); position: relative; }
.archi__couche { display: grid; grid-template-columns: 8.5rem minmax(0, 1fr); gap: var(--e-4); align-items: start; position: relative; }
.archi__couche:not(:last-child)::after {
  content: "";
  position: absolute;
  left: calc(8.5rem + var(--e-4) + var(--e-5));
  top: 100%;
  height: var(--e-5);
  border-left: 2px solid var(--bordure-forte);
}
.archi__nom { padding-top: var(--e-3); font-size: var(--t-s); font-weight: var(--g-fort); color: var(--texte-2); }
.archi__boite {
  padding: var(--e-3) var(--e-4);
  background: var(--surface);
  border: 1px solid var(--bordure);
  border-radius: var(--r-1);
}
.archi__techno { font-size: var(--t-s); color: var(--accent); }
.archi__role { margin-top: 2px; font-size: var(--t-s); color: var(--texte-2); }
@media (max-width: 640px) {
  .archi__couche { grid-template-columns: 1fr; gap: var(--e-1); }
  .archi__nom { padding-top: 0; }
  .archi__couche:not(:last-child)::after { left: var(--e-5); }
}
</style>
