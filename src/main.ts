import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import HomePage from './pages/HomePage.vue';
import ProjectPage from './pages/ProjectPage.vue';
import './styles/base.css';

const router = createRouter({
  // Adresses propres (/projet/relais-hub) ; sur GitHub Pages, 404.html renvoie vers l'appli.
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'accueil', component: HomePage },
    { path: '/projet/:id', name: 'projet', component: ProjectPage },
    { path: '/mentions-legales', name: 'mentions', component: () => import('./pages/MentionsLegales.vue') },
    // Pages du rapport de composants : seulement en développement, jamais publiées.
    ...(import.meta.env.DEV
      ? [
          { path: '/rapport-composants', component: () => import('./pages/rapport/RapportComposants.vue') },
          { path: '/specimen', component: () => import('./pages/rapport/Specimen.vue') },
        ]
      : []),
    { path: '/:chemin(.*)*', name: 'introuvable', component: () => import('./pages/Introuvable.vue') },
  ],
  scrollBehavior(to, _from, enregistree) {
    if (enregistree) return enregistree;
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0 };
  },
});

// Thème : choix enregistré, sinon celui du système. Paramètre ?mode= pour les captures.
const q = new URLSearchParams(location.search);
let mode = q.get('mode');
if (!mode) {
  try { mode = localStorage.getItem('portfolio-mode'); } catch { mode = null; }
}
document.documentElement.dataset.mode = mode ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair');

createApp(App).use(router).mount('#app');
