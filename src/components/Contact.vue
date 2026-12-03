<script setup lang="ts">
import { ref } from 'vue';
import Bouton from './Bouton.vue';
import Icone from './Icone.vue';
import Notification from './Notification.vue';

const props = withDefaults(defineProps<{ courriel: string; github: string; linkedin?: string; notifVisible?: boolean }>(), { notifVisible: false });
const copie = ref(props.notifVisible);
async function copier() {
  try { await navigator.clipboard.writeText(props.courriel); } catch { /* le lien mailto reste utilisable */ }
  copie.value = true;
  setTimeout(() => (copie.value = false), 2500);
}
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-titre">
    <h2 id="contact-titre">Contact</h2>
    <div class="contact__courriel">
      <Icone nom="Mail" :taille="20" />
      <a :href="`mailto:${courriel}`" class="contact__adresse">{{ courriel }}</a>
      <Bouton variante="secondaire" icone="Copy" @click="copier">Copier</Bouton>
    </div>
    <ul class="contact__liens">
      <li><a :href="github" rel="noopener">GitHub</a><span class="mono">{{ github.replace('https://', '') }}</span></li>
      <li v-if="linkedin"><a :href="linkedin" rel="noopener">LinkedIn</a><span class="mono">{{ linkedin.replace('https://', '') }}</span></li>
    </ul>
    <Notification texte="Adresse copiée" :visible="copie" :fixe="!notifVisible" />
  </section>
</template>

<style scoped>
.contact { display: grid; gap: var(--e-4); }
.contact h2 { font-size: var(--t-2xl); }
.contact__courriel { display: flex; align-items: center; gap: var(--e-3); flex-wrap: wrap; padding: var(--e-4) 0; border-top: 2px solid var(--texte); border-bottom: 1px solid var(--bordure); }
.contact__adresse { padding: 7px 0; font: var(--g-fort) var(--t-xl) var(--police-titre); text-decoration: none; overflow-wrap: anywhere; }
.contact__adresse:hover { color: var(--accent); }
.contact__liens { list-style: none; display: grid; gap: var(--e-2); font-size: var(--t-s); }
.contact__liens li { display: flex; gap: var(--e-3); align-items: baseline; }
.contact__liens a { min-width: 6rem; padding: 11px 0; font-weight: var(--g-fort); color: var(--accent); text-underline-offset: 3px; }
.contact__liens span { color: var(--texte-2); }
</style>
