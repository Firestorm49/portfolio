<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router';
import { projects } from '@/data/projects';
</script>

<template>
  <div class="shell">
    <header class="site-header">
      <RouterLink to="/" class="site-header__brand">
        <span class="site-header__mark">LG</span>
        <span>Landry Guillet</span>
      </RouterLink>
      <a
        class="site-header__link"
        href="https://github.com/Firestorm49"
        target="_blank"
        rel="noopener noreferrer"
      >GitHub ↗</a>
    </header>

    <RouterView />

    <footer class="site-footer">
      <p>Portfolio applicatif — {{ projects.length }} projets : plateforme de jeux, applications métier, outils de bureau et IA.</p>
    </footer>
  </div>
</template>
