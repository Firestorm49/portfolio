<template>
  <main class="mentions">
    <h1>Mentions légales</h1>

    <section>
      <h2>Éditeur</h2>
      <p>Landry Guillet, particulier.</p>
      <p>Contact : [ton.adresse@domaine.fr]</p>
      <p>Directeur de la publication : Landry Guillet.</p>
    </section>

    <section>
      <h2>Hébergeur</h2>
      <p>GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
    </section>

    <section>
      <h2>Données personnelles</h2>
      <p>
        Le site ne dépose aucun cookie et ne mesure pas l’audience. Il garde seulement, dans votre navigateur, le choix
        du thème clair ou sombre. L’adresse e-mail affichée sert uniquement à me contacter.
      </p>
    </section>

    <section>
      <h2>Contenus</h2>
      <p>
        Les textes et les captures d’écran sont ceux de mes propres projets. Les noms de logiciels tiers cités
        appartiennent à leurs éditeurs.
      </p>
    </section>
  </main>
</template>

<style scoped>
.mentions { display: grid; gap: var(--e-6); padding: var(--e-7) var(--marge-page); max-width: calc(70ch + 2 * var(--marge-page)); }
.mentions h1 { font-size: var(--t-3xl); }
.mentions section { display: grid; gap: var(--e-2); padding-top: var(--e-4); border-top: 1px solid var(--bordure); }
.mentions h2 { font-size: var(--t-l); }
.mentions p { color: var(--texte-2); }
</style>
