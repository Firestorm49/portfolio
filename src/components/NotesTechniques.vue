<script setup lang="ts">
defineProps<{ notes: string[] }>();
</script>

<template>
  <ol class="notes">
    <li v-for="(n, i) in notes" :key="i">
      <span class="notes__num mono">{{ String(i + 1).padStart(2, '0') }}</span>
      <p>{{ n }}</p>
    </li>
  </ol>
</template>

<style scoped>
.notes { list-style: none; display: grid; }
.notes li { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr); gap: var(--e-3); padding: var(--e-3) 0; border-bottom: 1px solid var(--bordure); }
.notes li:first-child { border-top: 1px solid var(--bordure); }
.notes__num { font-size: var(--t-xs); color: var(--texte-2); padding-top: 3px; }
.notes p { font-size: var(--t-s); max-width: 75ch; }
</style>
