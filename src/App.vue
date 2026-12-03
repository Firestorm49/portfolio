<script setup lang="ts">
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import BarreHaut from '@/components/BarreHaut.vue';
import PiedDePage from '@/components/PiedDePage.vue';

const route = useRoute();
// Les pages du rapport de composants s'affichent sans le cadre du site.
const nu = computed(() => route.path.startsWith('/rapport') || route.path.startsWith('/specimen'));
const actif = computed(() => (route.hash === '#parcours' ? 'parcours' : route.hash === '#contact' ? 'contact' : 'projets'));

function basculerTheme() {
  const html = document.documentElement;
  html.dataset.mode = html.dataset.mode === 'sombre' ? 'clair' : 'sombre';
  try { localStorage.setItem('portfolio-mode', html.dataset.mode); } catch { /* navigation privée : le choix dure le temps de la visite */ }
}
</script>

<template>
  <RouterView v-if="nu" />
  <div v-else class="site">
    <a href="#contenu" class="evitement">Aller au contenu</a>
    <BarreHaut :actif="actif" @basculer-theme="basculerTheme" />
    <div id="contenu" class="site__contenu" tabindex="-1"><RouterView /></div>
    <PiedDePage />
  </div>
</template>

<style>
.site { max-width: 1344px; margin: 0 auto; min-height: 100dvh; display: flex; flex-direction: column; }
.site__contenu { flex: 1; outline: none; }
.evitement {
  position: absolute;
  left: var(--marge-page);
  top: var(--e-2);
  z-index: 30;
  padding: var(--e-3) var(--e-4);
  background: var(--texte);
  color: var(--fond);
  border-radius: var(--r-1);
  font-weight: var(--g-fort);
  translate: 0 -200%;
}
.evitement:focus { translate: 0 0; }
</style>
