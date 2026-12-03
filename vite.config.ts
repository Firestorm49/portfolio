import { fileURLToPath, URL } from 'node:url';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';

const dossierCaptures = fileURLToPath(new URL('./public/captures', import.meta.url));
const ID = 'virtual:captures';

/**
 * Liste les écrans posés dans public/captures/<id-du-projet>/ (1.jpg, 2.jpg…), triés par numéro.
 * Un fichier ajouté apparaît sur le site sans toucher au code.
 */
function captures(): Plugin {
  const lire = () => {
    const liste: Record<string, string[]> = {};
    let dossiers: string[] = [];
    try { dossiers = readdirSync(dossierCaptures); } catch { return liste; }
    for (const id of dossiers) {
      const chemin = join(dossierCaptures, id);
      if (!statSync(chemin).isDirectory()) continue;
      const fichiers = readdirSync(chemin)
        .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
        .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }));
      if (fichiers.length) liste[id] = fichiers.map((f) => `captures/${id}/${f}`);
    }
    return liste;
  };
  return {
    name: 'captures',
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    load: (id) => (id === `\0${ID}` ? `export default ${JSON.stringify(lire())};` : undefined),
    configureServer(serveur) {
      serveur.watcher.add(dossierCaptures);
      const recharger = (f: string) => {
        if (!f.startsWith(dossierCaptures)) return;
        const mod = serveur.moduleGraph.getModuleById(`\0${ID}`);
        if (mod) serveur.moduleGraph.invalidateModule(mod);
        serveur.ws.send({ type: 'full-reload' });
      };
      serveur.watcher.on('add', recharger);
      serveur.watcher.on('unlink', recharger);
    },
  };
}

export default defineConfig({
  plugins: [vue(), captures()],
  // Publié sur GitHub Pages : https://firestorm49.github.io/portfolio/
  base: '/portfolio/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
