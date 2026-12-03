<script setup lang="ts">
import { computed } from 'vue';

const fichiers = import.meta.glob('../assets/icones/*.png', { eager: true, import: 'default' }) as Record<string, string>;

const props = withDefaults(defineProps<{ nom: string; taille?: number }>(), { taille: 18 });
const url = computed(() => fichiers[`../assets/icones/${props.nom}.png`] ?? '');
</script>

<template>
  <span
    class="icone"
    aria-hidden="true"
    :style="{ '--icone': `url(${url})`, width: `${taille}px`, height: `${taille}px` }"
  />
</template>

<style scoped>
.icone {
  display: inline-block;
  flex-shrink: 0;
  background: currentColor;
  mask: var(--icone) center / contain no-repeat;
}
</style>
