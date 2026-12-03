<script setup lang="ts">
import { computed } from 'vue';
import Icone from './Icone.vue';

const props = defineProps<{ statut: string }>();
const icone = computed(() => {
  switch (props.statut) {
    case 'Stable': return 'Valider';
    case 'Fonctionnel': return 'Valider';
    case 'En développement actif': return 'Update';
    case 'Prototype': return 'Sablier';
    default: return 'Info';
  }
});
const ton = computed(() => (props.statut === 'Stable' || props.statut === 'Fonctionnel' ? 'succes' : props.statut === 'Prototype' ? 'attention' : 'neutre'));
</script>

<template>
  <span class="statut" :class="`statut--${ton}`"><Icone :nom="icone" :taille="16" />{{ statut }}</span>
</template>

<style scoped>
.statut {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--t-s);
  color: var(--texte-2);
  white-space: nowrap;
}
.statut--succes :deep(.icone) { color: var(--succes); }
.statut--attention :deep(.icone) { color: var(--attention); }
.statut--neutre :deep(.icone) { color: var(--accent); }
</style>
