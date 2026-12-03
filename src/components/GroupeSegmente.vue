<script setup lang="ts">
const modele = defineModel<string>({ default: '' });
defineProps<{ libelle: string; options: { valeur: string; texte: string }[] }>();
</script>

<template>
  <fieldset class="segments">
    <legend class="visuellement-cache">{{ libelle }}</legend>
    <label v-for="o in options" :key="o.valeur" class="segments__choix">
      <input v-model="modele" type="radio" :value="o.valeur" class="visuellement-cache" />
      <span>{{ o.texte }}</span>
    </label>
  </fieldset>
</template>

<style scoped>
.segments {
  display: inline-flex;
  margin: 0;
  padding: 2px;
  border: 1px solid var(--bordure-forte);
  border-radius: var(--r-1);
  background: var(--surface);
  max-width: 100%;
  min-inline-size: 0;
  overflow-x: auto;
  scrollbar-width: thin;
}
.segments__choix span {
  display: inline-flex;
  align-items: center;
  min-height: 38px;
  padding: 0 var(--e-3);
  border-radius: 2px;
  font-size: var(--t-s);
  color: var(--texte-2);
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--duree) var(--courbe), color var(--duree) var(--courbe);
}
.segments__choix:hover span { color: var(--texte); background: var(--surface-2); }
.segments__choix input:checked + span { background: var(--texte); color: var(--fond); font-weight: var(--g-fort); }
.segments__choix input:focus-visible + span { outline: 2px solid var(--repere); outline-offset: 1px; }
</style>
