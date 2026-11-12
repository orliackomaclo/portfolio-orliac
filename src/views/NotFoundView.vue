<template>
  <section class="section">
    <div class="container notfound">
      <p class="terminal notfound__term"><span class="terminal__ok">404 Not Found</span> · {"detail": "Cette page n'existe pas."}</p>
      <h1 class="h2">Cette page n'existe pas.</h1>
      <RouterLink class="btn btn--violet" :to="{ name: 'home' }">Retour à l'accueil</RouterLink>
    </div>
  </section>
</template>
