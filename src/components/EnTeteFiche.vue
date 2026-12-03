<script setup lang="ts">
import { RouterLink } from 'vue-router';
import StatutProjet from './StatutProjet.vue';
import Bouton from './Bouton.vue';
import DepotPrive from './DepotPrive.vue';

defineProps<{
  nom: string;
  accroche: string;
  type: string;
  plateformes: string[];
  annee: string;
  statut: string;
  categorie: string;
}>();
</script>

<template>
  <header class="entete">
    <nav class="entete__ariane" aria-label="Fil d'Ariane">
      <RouterLink :to="{ path: '/', hash: '#projets' }">Projets</RouterLink>
      <span aria-hidden="true">/</span>
      <span>{{ categorie }}</span>
    </nav>
    <div class="entete__ligne">
      <div>
        <h1>{{ nom }}</h1>
        <p class="entete__accroche">{{ accroche }}</p>
      </div>
      <div class="entete__actions">
        <DepotPrive />
        <Bouton variante="principal" icone="ZoomUp" href="#captures">Voir les écrans</Bouton>
      </div>
    </div>
    <dl class="entete__meta">
      <div><dt>Type</dt><dd>{{ type }}</dd></div>
      <div><dt>Plateformes</dt><dd>{{ plateformes.join(', ') }}</dd></div>
      <div><dt>Année</dt><dd class="mono">{{ annee }}</dd></div>
      <div><dt>Statut</dt><dd><StatutProjet :statut="statut" /></dd></div>
    </dl>
  </header>
</template>

<style scoped>
.entete { display: grid; gap: var(--e-5); }
.entete__ariane { display: flex; gap: var(--e-2); font-size: var(--t-s); color: var(--texte-2); }
.entete__ariane { align-items: center; }
.entete__ariane a { color: var(--accent); text-underline-offset: 3px; display: inline-block; padding: 11px 0; }
.entete__ligne { display: flex; justify-content: space-between; align-items: flex-end; gap: var(--e-5); flex-wrap: wrap; }
.entete h1 { font-size: var(--t-3xl); }
.entete__accroche { margin-top: var(--e-3); max-width: 60ch; font-size: var(--t-l); color: var(--texte-2); line-height: 1.45; }
.entete__actions { display: flex; align-items: center; gap: var(--e-4); }
.entete__meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  border-top: 2px solid var(--texte);
  border-bottom: 1px solid var(--bordure);
}
.entete__meta > div { padding: var(--e-3) var(--e-4) var(--e-3) 0; }
.entete__meta > div + div { padding-left: var(--e-4); border-left: 1px solid var(--bordure); }
.entete__meta dt { font-size: var(--t-xs); color: var(--texte-2); }
.entete__meta dd { margin-top: 2px; font-size: var(--t-s); }
@media (max-width: 640px) {
  .entete h1 { font-size: var(--t-2xl); }
  .entete__meta > div + div { padding-left: 0; border-left: 0; }
  .entete__meta > div { border-bottom: 1px solid var(--bordure); }
}
</style>
