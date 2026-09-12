import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import App from './App.vue';
import HomePage from './pages/HomePage.vue';
import ProjectPage from './pages/ProjectPage.vue';
import './styles.css';

const router = createRouter({
  // Hash history: the site works from any static host (GitHub Pages, file://) with no
  // server-side rewrite rules.
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/projet/:id', name: 'project', component: ProjectPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

createApp(App).use(router).mount('#app');
