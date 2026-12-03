<script setup lang="ts">
import Bouton from '@/components/Bouton.vue';
</script>

<template>
  <main class="introuvable">
    <p class="introuvable__code mono">404</p>
    <h1>Page introuvable</h1>
    <p>Cette adresse ne mène à aucune page du site.</p>
    <Bouton variante="principal" :to="{ path: '/', hash: '#projets' }">Voir les projets</Bouton>
  </main>
</template>

<style scoped>
.introuvable { display: grid; justify-items: start; gap: var(--e-4); padding: var(--e-8) var(--marge-page); min-height: 60vh; align-content: center; }
.introuvable h1 { font-size: var(--t-3xl); }
.introuvable p { color: var(--texte-2); }
.introuvable__code { font-size: var(--t-l); color: var(--accent) !important; }
</style>
