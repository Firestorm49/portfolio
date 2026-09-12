<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router';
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
      <p>Portfolio applicatif — Sigma File Manager, WorkspaceManager, JiraSprintProject, UpdateSoftChecker, localhost-dashboard.</p>
    </footer>
  </div>
</template>
