<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { projects } from '@/data/projects';
import { CATEGORIES } from '@/data/types';

/** Maps a stack label ("Python 3.11", "C#") to a language name, or null when it is not a language. */
const LANGUAGE_PATTERNS: [RegExp, string][] = [
  [/^typescript/i, 'TypeScript'],
  [/^rust$/i, 'Rust'],
  [/^c#$/i, 'C#'],
  [/^python/i, 'Python'],
  [/^java(\s|$)/i, 'Java'],
  [/^gdscript$/i, 'GDScript'],
  [/javascript/i, 'JavaScript'],
];

function languageOf(label: string): string | null {
  for (const [pattern, name] of LANGUAGE_PATTERNS) {
    if (pattern.test(label)) return name;
  }
  return null;
}

const languages = computed(() => {
  const used = new Set<string>();
  for (const project of projects) {
    for (const item of project.stack) {
      const language = languageOf(item);
      if (language) used.add(language);
    }
  }
  return used.size;
});

const gameCount = computed(
  () => projects.filter(project => project.kind.startsWith('Jeu')).length,
);

const sections = computed(() =>
  CATEGORIES.map(category => ({
    category,
    items: projects.filter(project => project.category === category),
  })).filter(section => section.items.length > 0),
);

function anchorOf(category: string): string {
  return category
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** The router uses hash history, so section anchors are scrolled to in JS instead of changing the hash. */
function scrollTo(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>

<template>
  <main class="wrap">
    <section class="hero">
      <h1 class="hero__title">
        Des applications qui<br >
        <span class="hero__accent">résolvent de vrais problèmes.</span>
      </h1>
      <p class="hero__lead">
        {{ projects.length }} projets développés de bout en bout : une plateforme de jeux en Rust et WebAssembly
        avec son catalogue de {{ gameCount }} jeux, un ERP pour garages automobiles, une librairie React publiée
        sur npm, des outils de bureau pour développeurs et des applications de création assistée par IA.
      </p>

      <div class="hero__stats">
        <div>
          <div class="hero__stat-value">{{ projects.length }}</div>
          <div class="hero__stat-label">projets</div>
        </div>
        <div>
          <div class="hero__stat-value">{{ gameCount }}</div>
          <div class="hero__stat-label">jeux</div>
        </div>
        <div>
          <div class="hero__stat-value">{{ languages }}</div>
          <div class="hero__stat-label">langages</div>
        </div>
        <div>
          <div class="hero__stat-value">{{ sections.length }}</div>
          <div class="hero__stat-label">domaines</div>
        </div>
      </div>

      <nav class="toc" aria-label="Domaines">
        <a
          v-for="section in sections"
          :key="section.category"
          class="chip"
          :href="`#${anchorOf(section.category)}`"
          @click.prevent="scrollTo(anchorOf(section.category))"
        >
          {{ section.category }} · {{ section.items.length }}
        </a>
      </nav>
    </section>

    <section
      v-for="section in sections"
      :id="anchorOf(section.category)"
      :key="section.category"
      class="section"
    >
      <h2 class="section__title">{{ section.category }}</h2>
      <p class="section__hint">Cliquez sur un projet pour le détail complet des fonctionnalités.</p>

      <div class="grid">
        <RouterLink
          v-for="project in section.items"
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
