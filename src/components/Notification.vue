<script setup lang="ts">
import Icone from './Icone.vue';

withDefaults(defineProps<{ texte: string; visible?: boolean; fixe?: boolean }>(), { visible: true, fixe: true });
</script>

<template>
  <div class="notif" :class="{ 'notif--fixe': fixe, 'notif--visible': visible }" role="status" aria-live="polite">
    <Icone nom="Valider" :taille="18" class="notif__icone" />
    <span>{{ texte }}</span>
  </div>
</template>

<style scoped>
.notif {
  display: inline-flex;
  align-items: center;
  gap: var(--e-2);
  padding: var(--e-3) var(--e-4);
  background: var(--texte);
  color: var(--fond);
  border-radius: var(--r-1);
  font-size: var(--t-s);
  box-shadow: var(--elevation);
  opacity: 0;
  translate: 0 8px;
  transition: opacity 200ms var(--courbe), translate 200ms var(--courbe);
}
.notif--visible { opacity: 1; translate: 0 0; }
.notif--fixe { position: fixed; left: 50%; bottom: var(--e-5); translate: -50% 8px; z-index: 20; }
.notif--fixe.notif--visible { translate: -50% 0; }
.notif__icone { color: var(--succes); filter: brightness(1.4); }
[data-mode='sombre'] .notif__icone { filter: brightness(0.7); }
</style>
