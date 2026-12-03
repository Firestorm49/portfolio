<script setup lang="ts">
import { ref } from 'vue';
import Visionneuse from './Visionneuse.vue';
import type { Capture } from '@/data/types';
import Icone from './Icone.vue';
import EcranAFournir from './EcranAFournir.vue';
import { computed } from 'vue';


const props = withDefaults(defineProps<{ captures: Capture[]; ouverteA?: number }>(), { ouverteA: -1 });

const active = ref(0);
const reelles = computed(() => props.captures.filter((c) => c.src));
const visionneuse = ref<InstanceType<typeof Visionneuse> | null>(null);
function ouvrir(i: number) {
  active.value = i;
  visionneuse.value?.ouvrir(reelles.value.indexOf(props.captures[i]));
}
defineExpose({ ouvrir });
</script>

<template>
  <section id="captures" class="galerie" aria-label="Écrans du projet">
    <figure class="galerie__principale">
      <button v-if="captures[active].src" type="button" class="galerie__agrandir" @click="ouvrir(active)">
        <img :src="captures[active].src" :alt="captures[active].legende" />
        <span class="galerie__loupe"><Icone nom="ZoomUp" :taille="16" />Agrandir</span>
      </button>
      <div v-else class="galerie__agrandir galerie__agrandir--vide"><EcranAFournir :legende="captures[active].legende" /></div>
      <figcaption>{{ captures[active].legende }}</figcaption>
    </figure>
    <ul class="galerie__vignettes">
      <li v-for="(c, i) in captures" :key="c.src">
        <button
          type="button"
          :aria-current="i === active ? 'true' : undefined"
          :aria-label="`Afficher : ${c.legende}`"
          @click="active = i"
        >
          <img v-if="c.src" :src="c.src" alt="" loading="lazy" />
          <EcranAFournir v-else :legende="c.legende" compact />
        </button>
      </li>
    </ul>
    <Visionneuse v-if="reelles.length" ref="visionneuse" :captures="reelles" :ouverte-a="props.ouverteA" />
  </section>
</template>

<style scoped>
.galerie { display: grid; gap: var(--e-3); }
.galerie__principale figcaption { margin-top: var(--e-2); font-size: var(--t-s); color: var(--texte-2); }
.galerie__agrandir {
  display: block;
  position: relative;
  width: 100%;
  padding: 0;
  border: 1px solid var(--bordure);
  border-radius: var(--r-2);
  overflow: hidden;
  background: var(--surface-2);
  cursor: zoom-in;
  aspect-ratio: 16 / 9;
}
.galerie__agrandir--vide { cursor: default; }
.galerie__agrandir img { width: 100%; height: 100%; object-fit: cover; object-position: top left; }
.galerie__loupe {
  position: absolute;
  right: var(--e-3);
  bottom: var(--e-3);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px var(--e-3);
  border-radius: var(--r-1);
  background: var(--texte);
  color: var(--fond);
  font: var(--g-fort) var(--t-xs) var(--police-texte);
  opacity: 0;
  transition: opacity var(--duree) var(--courbe);
}
.galerie__agrandir:hover .galerie__loupe,
.galerie__agrandir:focus-visible .galerie__loupe { opacity: 1; }
.galerie__vignettes {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: var(--e-2);
}
.galerie__vignettes button {
  display: block;
  width: 100%;
  padding: 0;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--bordure);
  border-radius: var(--r-1);
  overflow: hidden;
  background: var(--surface-2);
  cursor: pointer;
  opacity: 0.7;
  transition: opacity var(--duree) var(--courbe), border-color var(--duree) var(--courbe);
}
.galerie__vignettes button:hover { opacity: 1; }
.galerie__vignettes button[aria-current='true'] { opacity: 1; border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }
.galerie__vignettes img { width: 100%; height: 100%; object-fit: cover; object-position: top left; }
</style>
