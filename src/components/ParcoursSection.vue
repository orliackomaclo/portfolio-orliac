<!-- Parcours : la ligne de la timeline se remplit au fil du scroll -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { parcours } from '../data/portfolio.js'

const liste = ref(null)
const progression = ref(0)

function maj() {
  if (!liste.value) return
  const r = liste.value.getBoundingClientRect()
  const repere = window.innerHeight * 0.6
  progression.value = Math.min(Math.max((repere - r.top) / r.height, 0), 1)
}
onMounted(() => {
  maj()
  window.addEventListener('scroll', maj, { passive: true })
  window.addEventListener('resize', maj)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', maj)
  window.removeEventListener('resize', maj)
})
</script>

<template>
  <section id="parcours" class="section" aria-labelledby="parcours-titre">
    <div class="container parcours__grid">
      <div v-reveal class="parcours__intro">
        <span class="label">Parcours</span>
        <h2 id="parcours-titre" class="h2">{{ parcours.titre }}</h2>
        <p>{{ parcours.intro }}</p>
      </div>
      <ol ref="liste" class="timeline" role="list" :style="{ '--progress': progression }">
        <li class="timeline__rail" aria-hidden="true"><span></span></li>
        <li
          v-for="(e, i) in parcours.etapes"
          :key="e.titre"
          v-reveal="i * 80"
          class="tl-item"
          :class="{ 'is-reached': progression * parcours.etapes.length > i + 0.2 }"
        >
          <span class="pastille" :class="`pastille--${e.couleur}`" aria-hidden="true">{{ e.initiales }}</span>
          <div>
            <p class="tl-item__date"><Txt :t="e.dates" /></p>
            <h3 class="tl-item__title"><Txt :t="e.titre" /></h3>
            <p><Txt :t="e.texte" /></p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
