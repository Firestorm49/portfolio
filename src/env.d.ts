/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<object, object, unknown>;
  export default component;
}

declare module 'virtual:captures' {
  /** Écrans trouvés dans public/captures/<id>/, chemins relatifs à la base du site. */
  const captures: Record<string, string[]>;
  export default captures;
}
