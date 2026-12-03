<script setup lang="ts">
import Icone from './Icone.vue';

const modele = defineModel<string>({ default: '' });
defineProps<{ libelle: string; indication?: string }>();
</script>

<template>
  <label class="recherche">
    <span class="visuellement-cache">{{ libelle }}</span>
    <Icone nom="Search" :taille="18" class="recherche__icone" />
    <input v-model="modele" type="search" :placeholder="indication ?? libelle" />
    <button v-if="modele" type="button" class="recherche__vider" aria-label="Vider la recherche" @click="modele = ''">
      <Icone nom="Croix" :taille="14" />
    </button>
  </label>
</template>

<style scoped>
.recherche {
  display: flex;
  align-items: center;
  gap: var(--e-2);
  min-height: 44px;
  padding: 0 1px 0 var(--e-3);
  background: var(--surface);
  border: 1px solid var(--bordure-forte);
  border-radius: var(--r-1);
  color: var(--texte-2);
  transition: border-color var(--duree) var(--courbe);
}
.recherche:hover { border-color: var(--texte-2); }
.recherche:focus-within { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); color: var(--accent); }
.recherche input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--texte);
  font: var(--t-s) var(--police-texte);
  outline: none;
}
.recherche input::placeholder { color: var(--texte-2); }
.recherche input::-webkit-search-cancel-button { display: none; }
.recherche__vider {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: var(--r-1);
  background: transparent;
  color: var(--texte-2);
  cursor: pointer;
  position: relative;
}
.recherche__vider:hover { background: var(--surface-2); color: var(--texte); }
</style>
