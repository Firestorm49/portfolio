<script setup lang="ts">
import { RouterLink } from 'vue-router';
import Icone from './Icone.vue';

withDefaults(
  defineProps<{
    variante?: 'principal' | 'secondaire' | 'discret';
    icone?: string;
    href?: string;
    to?: string | { path: string; hash?: string };
    telecharger?: boolean;
    disabled?: boolean;
    seuleIcone?: boolean;
    libelle?: string;
  }>(),
  { variante: 'secondaire' },
);
</script>

<template>
  <component
    :is="to ? RouterLink : href ? 'a' : 'button'"
    :to="to"
    :href="href"
    :download="telecharger ? '' : undefined"
    :type="href || to ? undefined : 'button'"
    class="bouton"
    :class="[`bouton--${variante}`, { 'bouton--icone': seuleIcone }]"
    :disabled="href || to ? undefined : disabled"
    :aria-disabled="href && disabled ? 'true' : undefined"
    :aria-label="seuleIcone ? libelle : undefined"
  >
    <Icone v-if="icone" :nom="icone" :taille="18" />
    <span v-if="!seuleIcone"><slot /></span>
  </component>
</template>

<style scoped>
.bouton {
  display: inline-flex;
  align-items: center;
  gap: var(--e-2);
  min-height: 44px;
  padding: 0 var(--e-4);
  border-radius: var(--r-1);
  border: 1px solid transparent;
  font: var(--g-fort) var(--t-s) / 1.2 var(--police-texte);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  position: relative;
  transition: background-color var(--duree) var(--courbe), border-color var(--duree) var(--courbe),
    color var(--duree) var(--courbe);
}
.bouton--principal { background: var(--accent); color: var(--sur-accent); }
.bouton--principal:hover { background: var(--accent-survol); }
.bouton--secondaire { background: transparent; color: var(--texte); border-color: var(--bordure-forte); }
.bouton--secondaire:hover { border-color: var(--texte); background: var(--surface-2); }
.bouton--discret { background: transparent; color: var(--texte); padding: 0 var(--e-2); }
.bouton--discret:hover { background: var(--surface-2); }
.bouton--icone { width: 44px; padding: 0; justify-content: center; }
.bouton:disabled,
.bouton[aria-disabled='true'] { opacity: 0.45; cursor: not-allowed; pointer-events: none; }
.bouton:disabled:hover { background: inherit; }
</style>
