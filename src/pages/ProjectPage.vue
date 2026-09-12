<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { getProject } from '@/data/projects';

const route = useRoute();
const project = computed(() => getProject(route.params.id as string));
</script>

<template>
  <main class="wrap" v-if="project" :style="{ '--card-accent': project.accent }">
    <RouterLink to="/" class="back">← Toutes les applications</RouterLink>

    <header class="detail__head">
      <div class="chips">
        <span class="chip chip--accent">{{ project.kind }}</span>
        <span class="chip">{{ project.status }}</span>
      </div>

      <h1 class="detail__title">{{ project.name }}</h1>
      <p class="detail__tagline">{{ project.tagline }}</p>
      <p class="detail__desc">{{ project.description }}</p>

      <div class="chips">
        <span v-for="tech in project.stack" :key="tech" class="chip">{{ tech }}</span>
      </div>

      <div class="meta">
        <div>
          <div class="meta__label">Plateformes</div>
          <div class="meta__value">{{ project.platforms.join(' · ') }}</div>
        </div>
        <div>
          <div class="meta__label">Année</div>
          <div class="meta__value">{{ project.year }}</div>
        </div>
        <div>
          <div class="meta__label">Statut</div>
          <div class="meta__value">{{ project.status }}</div>
        </div>
        <div v-if="project.repo">
          <div class="meta__label">Dépôt</div>
          <a class="meta__value" :href="project.repo" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </header>

    <section class="block">
      <h2 class="block__title">Fonctionnalités</h2>
      <div class="feature-grid">
        <article v-for="group in project.featureGroups" :key="group.title" class="feature">
          <h3 class="feature__title">{{ group.title }}</h3>
          <ul class="feature__list">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </section>

    <section v-if="project.subComponents" class="block">
      <h2 class="block__title">{{ project.subComponents.title }}</h2>
      <p class="section__hint">{{ project.subComponents.intro }}</p>

      <div class="sub-grid">
        <article v-for="item in project.subComponents.items" :key="item.name" class="sub">
          <h3 class="sub__name">{{ item.name }}</h3>
          <p class="sub__summary">{{ item.summary }}</p>
          <ul class="sub__list">
            <li v-for="detail in item.details" :key="detail">{{ detail }}</li>
          </ul>
          <div v-if="item.tags" class="chips">
            <span v-for="tag in item.tags" :key="tag" class="chip">{{ tag }}</span>
          </div>
        </article>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">Choix techniques</h2>
      <ul class="tech-list">
        <li v-for="note in project.technical" :key="note">{{ note }}</li>
      </ul>
    </section>
  </main>

  <main class="wrap" v-else>
    <section class="hero">
      <h1 class="hero__title">Application introuvable</h1>
      <RouterLink to="/" class="back">← Retour à l'accueil</RouterLink>
    </section>
  </main>
</template>
