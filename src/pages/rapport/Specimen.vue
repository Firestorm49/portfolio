<script setup lang="ts">
import { projects } from '@/data/projects';
import { relaisHub as rh } from '@/data/relaisHub';
import BarreHaut from '@/components/BarreHaut.vue';
import Presentation from '@/components/Presentation.vue';
import CarteProjetPhare from '@/components/CarteProjetPhare.vue';
import Catalogue from '@/components/Catalogue.vue';
</script>

<template>
  <div id="specimen" style="width: 1280px">
    <BarreHaut actif="projets" />
    <Presentation :nb-projets="projects.length" />
    <section style="padding: 0 var(--marge-page) var(--e-7); display: grid; gap: var(--e-6)">
      <h2 style="font-size: var(--t-2xl)">Projets phares</h2>
      <CarteProjetPhare :nom="rh.nom" :type="rh.type" :statut="rh.statut" :accroche="rh.accroche" :points-forts="rh.pointsForts" :techno="rh.techno" :capture="rh.captures[0].src" lien="/projet/relais-hub" :annee="rh.annee" />
      <h2 style="font-size: var(--t-2xl); margin-top: var(--e-5)">Tous les projets</h2>
      <Catalogue :projets="projects" :limite="4" />
    </section>
  </div>
</template>
