<script setup lang="ts">
import Bouton from './Bouton.vue';

const cv = `${import.meta.env.BASE_URL}cv-landry-guillet.pdf`;

defineProps<{ nbProjets: number }>();
</script>

<template>
  <section class="presentation" aria-labelledby="presentation-titre">
    <div class="presentation__texte">
      <h1 id="presentation-titre">Landry Guillet</h1>
      <p class="presentation__metier">Développeur logiciel</p>
      <p class="presentation__phrase">
        Je conçois et je livre des applications de bureau, web et mobiles, de la maquette à l'installateur.
        Mes dépôts sont privés : chaque projet est montré ici avec ses écrans et la façon dont il est construit.
      </p>
      <div class="presentation__actions">
        <Bouton variante="principal" icone="Download" :href="cv" telecharger>Télécharger le CV</Bouton>
        <Bouton variante="secondaire" icone="Mail" :to="{ path: '/', hash: '#contact' }">Me contacter</Bouton>
      </div>
    </div>
    <dl class="presentation__fiche">
      <div><dt>Projets présentés</dt><dd class="mono">{{ nbProjets }}</dd></div>
      <div><dt>Langages</dt><dd>TypeScript, Rust, C#, Python</dd></div>
      <div><dt>Plateformes</dt><dd>Windows, Linux, macOS, Android, web</dd></div>
      <div><dt>Supervision</dt><dd>InTouch, WinCC, PcVue, Ignition</dd></div>
    </dl>
  </section>
</template>

<style scoped>
.presentation {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: var(--e-7);
  align-items: end;
  padding: var(--e-8) var(--marge-page) var(--e-7);
  container-type: inline-size;
}
.presentation h1 { font-size: var(--t-3xl); letter-spacing: -0.01em; }
.presentation__metier {
  margin-top: var(--e-2);
  font: var(--g-fort) var(--t-l) / 1.3 var(--police-titre);
  color: var(--accent);
}
.presentation__phrase {
  margin-top: var(--e-4);
  max-width: 62ch;
  font-size: var(--t-m);
  color: var(--texte-2);
}
.presentation__actions { display: flex; flex-wrap: wrap; gap: var(--e-3); margin-top: var(--e-5); }
.presentation__fiche {
  border-top: 2px solid var(--texte);
  font-size: var(--t-s);
}
.presentation__fiche > div {
  display: grid;
  grid-template-columns: 9.5rem 1fr;
  gap: var(--e-3);
  padding: var(--e-3) 0;
  border-bottom: 1px solid var(--bordure);
}
.presentation__fiche dt { color: var(--texte-2); }
.presentation__fiche dd { color: var(--texte); }
@media (max-width: 860px) {
  .presentation { grid-template-columns: 1fr; gap: var(--e-6); padding-top: var(--e-7); }
  .presentation h1 { font-size: var(--t-2xl); }
}
</style>
