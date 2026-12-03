<script setup lang="ts">
import type { FeatureGroup } from '@/data/types';

withDefaults(defineProps<{ groupes: FeatureGroup[]; ouverts?: number }>(), { ouverts: 1 });
</script>

<template>
  <div class="fonctions">
    <details v-for="(g, i) in groupes" :key="g.title" :open="i < ouverts">
      <summary>
        <span>{{ g.title }}</span>
        <span class="fonctions__nb mono">{{ g.items.length }}</span>
      </summary>
      <ul>
        <li v-for="it in g.items" :key="it">{{ it }}</li>
      </ul>
    </details>
  </div>
</template>

<style scoped>
.fonctions { border-top: 1px solid var(--bordure); }
details { border-bottom: 1px solid var(--bordure); }
summary {
  display: flex;
  align-items: center;
  gap: var(--e-3);
  min-height: 48px;
  cursor: pointer;
  list-style: none;
  font: var(--g-fort) var(--t-m) var(--police-titre);
}
summary::-webkit-details-marker { display: none; }
summary::before {
  content: "";
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--texte-2);
  border-bottom: 2px solid var(--texte-2);
  rotate: -45deg;
  transition: rotate var(--duree) var(--courbe);
  flex-shrink: 0;
}
details[open] summary::before { rotate: 45deg; }
summary:hover { color: var(--accent); }
.fonctions__nb { margin-left: auto; font-size: var(--t-xs); font-weight: var(--g-texte); color: var(--texte-2); }
ul { padding: 0 0 var(--e-4) calc(var(--e-5) + 2px); display: grid; gap: var(--e-2); font-size: var(--t-s); color: var(--texte-2); max-width: 75ch; }
li::marker { color: var(--accent); }
</style>
