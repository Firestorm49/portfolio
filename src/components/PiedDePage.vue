<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <footer class="pied">
    <p>Landry Guillet, 2026</p>
    <nav aria-label="Pied de page">
      <RouterLink :to="{ path: '/', hash: '#contact' }">Contact</RouterLink>
      <a href="https://github.com/Firestorm49" rel="noopener">GitHub</a>
      <RouterLink to="/mentions-legales">Mentions légales</RouterLink>
    </nav>
  </footer>
</template>

<style scoped>
.pied {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--e-4);
  flex-wrap: wrap;
  padding: var(--e-5) var(--marge-page);
  border-top: 1px solid var(--bordure);
  font-size: var(--t-s);
  color: var(--texte-2);
}
.pied nav { display: flex; gap: var(--e-5); flex-wrap: wrap; }
.pied a { text-underline-offset: 3px; display: inline-block; padding: 11px 0; }
.pied a:hover { color: var(--texte); }
</style>
