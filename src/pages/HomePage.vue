<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { projects } from '@/data/projects';

const extensionCount = computed(() => {
  const sigma = projects.find(project => project.id === 'sigma-file-manager');
  return sigma?.subComponents?.items.length ?? 0;
});

const languages = computed(() => {
  const known = ['TypeScript', 'Rust', 'C#', 'Python 3.9+'];
  const used = new Set<string>();
  for (const project of projects) {
    for (const item of project.stack) {
      if (known.includes(item)) used.add(item === 'Python 3.9+' ? 'Python' : item);
    }
  }
  return used.size;
});
</script>

<template>
  <main class="wrap">
    <section class="hero">
      <h1 class="hero__title">
        Des applications de bureau qui<br >
        <span class="hero__accent">résolvent de vrais problèmes.</span>
      </h1>
      <p class="hero__lead">
        Cinq applications développées de bout en bout : un gestionnaire de fichiers étendu par
        {{ extensionCount }} extensions maison, un hub d'outils pour développeur, un board de sprints
        assisté par IA, un gestionnaire de mises à jour et un dashboard réseau local.
        Windows, Linux et macOS.
      </p>

      <div class="hero__stats">
        <div>
          <div class="hero__stat-value">{{ projects.length }}</div>
          <div class="hero__stat-label">applications</div>
        </div>
        <div>
          <div class="hero__stat-value">{{ extensionCount }}</div>
          <div class="hero__stat-label">extensions Sigma</div>
        </div>
        <div>
          <div class="hero__stat-value">{{ languages }}</div>
          <div class="hero__stat-label">langages</div>
        </div>
        <div>
          <div class="hero__stat-value">3</div>
          <div class="hero__stat-label">OS supportés</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section__title">Applications</h2>
      <p class="section__hint">Cliquez sur une application pour le détail complet des fonctionnalités.</p>

      <div class="grid">
        <RouterLink
          v-for="project in projects"
          :key="project.id"
          class="card"
          :style="{ '--card-accent': project.accent }"
          :to="{ name: 'project', params: { id: project.id } }"
        >
          <div class="card__top">
            <span class="card__dot" />
            <h3 class="card__name">{{ project.name }}</h3>
            <span class="card__kind">{{ project.kind }}</span>
          </div>

          <p class="card__tagline">{{ project.tagline }}</p>

          <ul class="card__list">
            <li v-for="highlight in project.highlights.slice(0, 3)" :key="highlight">
              {{ highlight }}
            </li>
          </ul>

          <div class="chips">
            <span v-for="tech in project.stack.slice(0, 4)" :key="tech" class="chip">{{ tech }}</span>
            <span v-if="project.stack.length > 4" class="chip">+{{ project.stack.length - 4 }}</span>
          </div>

          <span class="card__cta">Voir le détail →</span>
        </RouterLink>
      </div>
    </section>
  </main>
</template>
