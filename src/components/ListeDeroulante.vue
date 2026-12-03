<script setup lang="ts">
import Icone from './Icone.vue';

const modele = defineModel<string>({ default: '' });
defineProps<{ libelle: string; options: { valeur: string; texte: string }[] }>();
</script>

<template>
  <label class="liste">
    <span class="liste__libelle">{{ libelle }}</span>
    <span class="liste__cadre">
      <select v-model="modele">
        <option v-for="o in options" :key="o.valeur" :value="o.valeur">{{ o.texte }}</option>
      </select>
      <Icone nom="ChevronBas" :taille="14" class="liste__chevron" />
    </span>
  </label>
</template>

<style scoped>
.liste { display: inline-flex; align-items: center; gap: var(--e-2); font-size: var(--t-s); }
.liste__libelle { color: var(--texte-2); white-space: nowrap; }
.liste__cadre { position: relative; display: inline-flex; }
.liste select {
  appearance: none;
  min-height: 44px;
  padding: 0 var(--e-6) 0 var(--e-3);
  background: var(--surface);
  color: var(--texte);
  border: 1px solid var(--bordure-forte);
  border-radius: var(--r-1);
  font: var(--g-fort) var(--t-s) var(--police-texte);
  cursor: pointer;
}
.liste select:hover { border-color: var(--texte-2); }
.liste select:focus-visible { border-color: var(--accent); outline: 2px solid var(--repere); outline-offset: 2px; }
.liste__chevron { position: absolute; right: var(--e-3); top: 50%; translate: 0 -50%; pointer-events: none; color: var(--texte-2); }
</style>
