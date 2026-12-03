<script setup lang="ts">
import Icone from './Icone.vue';
import Infobulle from './Infobulle.vue';

withDefaults(defineProps<{ bulleVisible?: boolean }>(), { bulleVisible: false });
</script>

<template>
  <Infobulle texte="Le code n'est pas public. Démonstration en visio sur demande." :visible="bulleVisible">
    <span class="depot" tabindex="0"><Icone nom="Lock" :taille="16" />Dépôt privé</span>
  </Infobulle>
</template>

<style scoped>
.depot {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-size: var(--t-s);
  color: var(--texte-2);
  cursor: help;
}
</style>
