<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Bouton from './Bouton.vue';
import type { Capture } from '@/data/types';

const props = withDefaults(defineProps<{ captures: Capture[]; ouverteA?: number; enLigne?: boolean }>(), { ouverteA: -1, enLigne: false });
const dialogue = ref<HTMLDialogElement | null>(null);
const index = ref(0);

function ouvrir(i: number) {
  index.value = i;
  if (props.enLigne) return;
  dialogue.value?.showModal();
}
function fermer() { dialogue.value?.close(); }
function aller(pas: number) { index.value = (index.value + pas + props.captures.length) % props.captures.length; }
function clavier(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') aller(1);
  if (e.key === 'ArrowLeft') aller(-1);
}
onMounted(() => { if (props.ouverteA >= 0) ouvrir(props.ouverteA); });
defineExpose({ ouvrir });
</script>

<template>
  <component
    :is="enLigne ? 'div' : 'dialog'"
    ref="dialogue"
    class="visionneuse"
    :class="{ 'visionneuse--en-ligne': enLigne }"
    aria-label="Visionneuse d'écrans"
    @keydown="clavier"
    @click.self="fermer"
  >
    <div class="visionneuse__haut">
      <p class="mono">{{ index + 1 }} / {{ captures.length }}</p>
      <p class="visionneuse__legende">{{ captures[index].legende }}</p>
      <Bouton variante="discret" icone="Croix" seule-icone libelle="Fermer" class="visionneuse__fermer" @click="fermer" />
    </div>
    <div class="visionneuse__scene">
      <Bouton variante="secondaire" icone="CaretPrev" seule-icone libelle="Écran précédent" @click="aller(-1)" />
      <img :src="captures[index].src" :alt="captures[index].legende" />
      <Bouton variante="secondaire" icone="CaretLast" seule-icone libelle="Écran suivant" @click="aller(1)" />
    </div>
  </component>
</template>

<style scoped>
.visionneuse {
  width: min(1400px, 100vw - 32px);
  max-width: none;
  height: min(900px, 100dvh - 32px);
  max-height: none;
  padding: 0;
  border: 1px solid var(--bordure);
  border-radius: var(--r-2);
  background: var(--fond);
  color: var(--texte);
  box-shadow: var(--elevation);
  overflow: hidden;
  display: none;
  flex-direction: column;
}
.visionneuse[open],
.visionneuse--en-ligne { display: flex; }
.visionneuse--en-ligne { width: 100%; height: 640px; }
.visionneuse::backdrop { background: color-mix(in srgb, var(--fond) 25%, rgb(0 0 0 / 0.75)); }
.visionneuse__haut {
  display: flex;
  align-items: center;
  gap: var(--e-4);
  padding: var(--e-2) var(--e-2) var(--e-2) var(--e-5);
  border-bottom: 1px solid var(--bordure);
  font-size: var(--t-s);
}
.visionneuse__haut .mono { color: var(--texte-2); }
.visionneuse__legende { flex: 1; min-width: 0; }
.visionneuse__scene {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-rows: minmax(0, 1fr);
  align-items: center;
  gap: var(--e-4);
  padding: var(--e-4);
}
.visionneuse__scene img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: var(--r-1);
}
</style>
