<script setup lang="ts">
import Icone from './Icone.vue';
import Bouton from './Bouton.vue';

const emit = defineEmits<{ reinitialiser: [] }>();
</script>

<template>
  <div class="vide" role="status">
    <Icone nom="Filtre" :taille="24" />
    <p class="vide__titre">Aucun projet ne correspond à ces filtres</p>
    <Bouton variante="secondaire" @click="emit('reinitialiser')">Retirer les filtres</Bouton>
  </div>
</template>

<style scoped>
.vide {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--e-3);
  padding: var(--e-6) var(--e-5);
  border: 1px dashed var(--bordure-forte);
  border-radius: var(--r-2);
  color: var(--texte-2);
}
.vide__titre { font-weight: var(--g-fort); color: var(--texte); }
</style>
