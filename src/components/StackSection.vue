<script setup>
import { stack } from '../data/portfolio.js'
</script>

<template>
  <section id="stack" class="section section--alt" aria-labelledby="stack-titre">
    <div class="container">
      <div v-reveal class="section__head">
        <span class="label">Stack</span>
        <h2 id="stack-titre" class="h2">Mes outils</h2>
      </div>
      <div class="grid-stack">
        <article
          v-for="(s, i) in stack"
          :key="s.titre"
          v-reveal="i * 80"
          class="stack-card"
          :class="`stack-card--${s.couleur}`"
        >
          <h3>{{ s.titre }}</h3>
          <ul class="chips" role="list">
            <li v-for="(o, j) in s.outils" :key="o" :style="{ '--j': j }">{{ o }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
