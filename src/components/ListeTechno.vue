<script setup lang="ts">
defineProps<{ techno: string[]; max?: number }>();
</script>

<template>
  <ul class="techno mono">
    <li v-for="t in max ? techno.slice(0, max) : techno" :key="t">{{ t }}</li>
    <li v-if="max && techno.length > max" class="techno__plus">+{{ techno.length - max }}</li>
  </ul>
</template>

<style scoped>
.techno {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: var(--e-1) var(--e-2);
  font-size: var(--t-xs);
  color: var(--texte-2);
}
.techno li:not(:last-child)::after { content: ","; }
.techno__plus { color: var(--texte-2); }
</style>
