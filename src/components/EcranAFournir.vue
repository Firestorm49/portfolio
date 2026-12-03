<script setup lang="ts">
import Icone from './Icone.vue';

defineProps<{ legende: string; compact?: boolean }>();
</script>

<template>
  <div class="afournir" :class="{ 'afournir--compact': compact }">
    <Icone nom="Desktop" :taille="compact ? 16 : 24" />
    <p v-if="!compact"><span class="afournir__etiquette">Écran à fournir</span>{{ legende }}</p>
  </div>
</template>

<style scoped>
.afournir {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: var(--e-2);
  width: 100%;
  height: 100%;
  padding: var(--e-5);
  background: repeating-linear-gradient(-45deg, var(--surface-2) 0 12px, var(--fond) 12px 24px);
  color: var(--texte-2);
  font-size: var(--t-s);
}
.afournir__etiquette { display: block; font-weight: var(--g-fort); color: var(--texte); }
.afournir--compact { justify-content: center; align-items: center; padding: 0; }
</style>
