<script setup lang="ts">
import { useId } from 'vue';

withDefaults(defineProps<{ texte: string; visible?: boolean }>(), { visible: false });
const id = useId();
</script>

<template>
  <span class="infobulle" :class="{ 'infobulle--visible': visible }" :aria-describedby="id">
    <slot />
    <span :id="id" role="tooltip" class="infobulle__bulle">{{ texte }}</span>
  </span>
</template>

<style scoped>
.infobulle { position: relative; display: inline-flex; }
.infobulle__bulle {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  width: max-content;
  max-width: 28ch;
  padding: var(--e-2) var(--e-3);
  background: var(--texte);
  color: var(--fond);
  border-radius: var(--r-1);
  font-size: var(--t-xs);
  line-height: 1.4;
  box-shadow: var(--elevation);
  opacity: 0;
  translate: 0 4px;
  pointer-events: none;
  transition: opacity var(--duree) var(--courbe) 300ms, translate var(--duree) var(--courbe) 300ms;
  z-index: 10;
}
.infobulle__bulle::after {
  content: "";
  position: absolute;
  top: 100%;
  left: var(--e-4);
  border: 6px solid transparent;
  border-top-color: var(--texte);
}
.infobulle:hover .infobulle__bulle,
.infobulle:focus-within .infobulle__bulle,
.infobulle--visible .infobulle__bulle { opacity: 1; translate: 0 0; }
</style>
