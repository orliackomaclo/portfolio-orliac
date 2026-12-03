<script setup>
import StackOrbit from './StackOrbit.vue'
</script>

<template>
  <section id="stack" class="section section--alt" aria-labelledby="stack-titre">
    <div class="container">
      <StackOrbit v-reveal>
        <div class="section__head">
          <span class="label">Stack</span>
          <h2 id="stack-titre" class="h2">Mes outils</h2>
        </div>
        <p class="stack-orbit__hint">Fais tourner la sphère, ou choisis une catégorie pour l'isoler.</p>
      </StackOrbit>
    </div>
  </section>
</template>
