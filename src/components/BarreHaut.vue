<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import Bouton from './Bouton.vue';

const cv = `${import.meta.env.BASE_URL}cv-landry-guillet.pdf`;

const props = withDefaults(defineProps<{ actif?: string; menuOuvert?: boolean }>(), { actif: 'projets', menuOuvert: false });
const emit = defineEmits<{ basculerTheme: [] }>();
const ouvert = ref(props.menuOuvert);
const liens = [
  { id: 'projets', libelle: 'Projets', hash: '#projets' },
  { id: 'parcours', libelle: 'Parcours', hash: '#parcours' },
  { id: 'contact', libelle: 'Contact', hash: '#contact' },
];
</script>

<template>
  <header class="barre">
    <RouterLink to="/" class="barre__nom">Landry Guillet</RouterLink>
    <nav id="nav-principale" class="barre__nav" :class="{ 'barre__nav--ouvert': ouvert }" aria-label="Navigation principale">
      <RouterLink
        v-for="l in liens"
        :key="l.id"
        :to="{ path: '/', hash: l.hash }"
        class="barre__lien"
        :aria-current="l.id === actif ? 'page' : undefined"
        @click="ouvert = false"
      >{{ l.libelle }}</RouterLink>
    </nav>
    <div class="barre__actions">
      <Bouton variante="discret" icone="ModeLoghtDark" seule-icone libelle="Changer de thème" @click="emit('basculerTheme')" />
      <Bouton variante="principal" icone="Download" :href="cv" telecharger class="barre__cv">CV</Bouton>
      <button
        type="button"
        class="barre__menu"
        :aria-expanded="ouvert"
        aria-controls="nav-principale"
        @click="ouvert = !ouvert"
      >Menu</button>
    </div>
  </header>
</template>

<style scoped>
.barre {
  display: flex;
  align-items: center;
  gap: var(--e-5);
  min-height: 64px;
  padding: 0 var(--marge-page);
  background: var(--fond);
  border-bottom: 1px solid var(--bordure);
  position: relative;
  container-type: inline-size;
}
.barre__nom {
  font: var(--g-fort) var(--t-m) / 1.25 var(--police-titre);
  padding: 12px 0;
  text-decoration: none;
  white-space: nowrap;
}
.barre__nav { display: flex; gap: var(--e-5); margin-left: auto; }
.barre__lien {
  text-decoration: none;
  font-size: var(--t-s);
  color: var(--texte-2);
  padding: 11px 0;
  border-bottom: 2px solid transparent;
}
.barre__lien:hover { color: var(--texte); }
.barre__lien[aria-current='page'] { color: var(--texte); border-bottom-color: var(--repere); }
.barre__actions { display: flex; align-items: center; gap: var(--e-2); }
.barre__menu {
  display: none;
  min-height: 44px;
  padding: 0 var(--e-3);
  border: 1px solid var(--bordure-forte);
  border-radius: var(--r-1);
  background: transparent;
  color: var(--texte);
  font: var(--g-fort) var(--t-s) var(--police-texte);
  cursor: pointer;
}
@container (max-width: 600px) {
  .barre__nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    padding: var(--e-2) var(--marge-page) var(--e-4);
    background: var(--fond);
    border-bottom: 1px solid var(--bordure);
    z-index: 5;
  }
  .barre__nav--ouvert { display: flex; }
  .barre__lien { padding: var(--e-3) 0; font-size: var(--t-m); border-bottom: 1px solid var(--bordure); }
  .barre__lien[aria-current='page'] { border-bottom-color: var(--bordure); box-shadow: inset 3px 0 0 var(--repere); padding-left: var(--e-3); }
  .barre__actions { margin-left: auto; }
  .barre__cv { display: none; }
  .barre__menu { display: inline-flex; align-items: center; }
}
</style>
