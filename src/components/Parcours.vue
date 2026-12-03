<script setup lang="ts">
import type { Etape } from '@/data/types';
defineProps<{ etapes: Etape[] }>();
</script>

<template>
  <ol class="parcours">
    <li v-for="e in etapes" :key="e.periode + e.poste">
      <p class="parcours__periode mono">{{ e.periode }}</p>
      <div class="parcours__corps">
        <h3>{{ e.poste }}</h3>
        <p class="parcours__lieu">{{ e.lieu }}</p>
        <p class="parcours__resume">{{ e.resume }}</p>
        <p v-if="e.techno" class="parcours__techno mono">{{ e.techno }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.parcours { list-style: none; display: grid; }
.parcours li { display: grid; grid-template-columns: 10rem minmax(0, 1fr); gap: var(--e-5); padding: var(--e-5) 0; border-bottom: 1px solid var(--bordure); }
.parcours li:first-child { border-top: 2px solid var(--texte); }
.parcours__periode { font-size: var(--t-s); color: var(--texte-2); padding-top: 2px; }
.parcours h3 { font-size: var(--t-l); }
.parcours__lieu { margin-top: 2px; font-size: var(--t-s); color: var(--accent); }
.parcours__resume { margin-top: var(--e-2); font-size: var(--t-s); color: var(--texte-2); max-width: 70ch; }
.parcours__techno { margin-top: var(--e-2); font-size: var(--t-xs); color: var(--texte-2); }
@media (max-width: 640px) { .parcours li { grid-template-columns: 1fr; gap: var(--e-1); } }
</style>
