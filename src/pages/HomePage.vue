<script setup lang="ts">
import { phares, tousLesProjets } from '@/data/phares';
import Presentation from '@/components/Presentation.vue';
import CarteProjetPhare from '@/components/CarteProjetPhare.vue';
import Catalogue from '@/components/Catalogue.vue';
import Parcours from '@/components/Parcours.vue';
import Contact from '@/components/Contact.vue';
import type { Etape } from '@/data/types';

// À remplir par Landry : son parcours, du plus récent au plus ancien.
const etapes: Etape[] = [
  { periode: '[années]', poste: '[Intitulé du poste]', lieu: '[Entreprise, ville]', resume: '[Deux lignes sur ce que tu y as fait, avec un résultat chiffré si possible.]', techno: '[technologies]' },
  { periode: '[années]', poste: '[Intitulé du poste]', lieu: '[Entreprise, ville]', resume: '[Deux lignes sur ce que tu y as fait.]', techno: '[technologies]' },
];
</script>

<template>
  <main>
    <Presentation :nb-projets="tousLesProjets.length" />

    <section id="projets" class="section" aria-labelledby="phares-titre">
      <h2 id="phares-titre">Projets phares</h2>
      <div class="section__pile">
        <CarteProjetPhare
          v-for="p in phares"
          :key="p.id"
          :nom="p.name"
          :type="p.kind"
          :statut="p.status"
          :accroche="p.tagline"
          :points-forts="p.highlights"
          :techno="p.stack"
          :capture="p.captures?.[0]?.src ?? ''"
          :legende-capture="p.captures?.[0]?.legende"
          :lien="`/projet/${p.id}`"
          :annee="p.year"
        />
      </div>
    </section>

    <section class="section" aria-labelledby="tous-titre">
      <h2 id="tous-titre">Tous les projets</h2>
      <Catalogue :projets="tousLesProjets" />
    </section>

    <section id="parcours" class="section" aria-labelledby="parcours-titre">
      <h2 id="parcours-titre">Parcours</h2>
      <Parcours :etapes="etapes" />
    </section>

    <div class="section">
      <Contact courriel="[ton.adresse@domaine.fr]" github="https://github.com/Firestorm49" />
    </div>
  </main>
</template>

<style scoped>
.section { padding: var(--e-7) var(--marge-page); display: grid; gap: var(--e-5); scroll-margin-top: var(--e-4); }
.section > h2 { font-size: var(--t-2xl); }
.section__pile { display: grid; gap: var(--e-6); }
</style>
