<script setup>
import { computed, ref, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import { etudes } from '../data/portfolio.js'
import CodeBlock from '../components/CodeBlock.vue'
import RevenueDemo from '../components/RevenueDemo.vue'
import NotFoundView from './NotFoundView.vue'

const props = defineProps({ slug: { type: String, required: true } })
const e = computed(() => etudes[props.slug])
const progression = ref(0)

watchEffect(() => {
  if (e.value) document.title = `${e.value.nom} · Étude de cas · Orliac Komaclo`
})

function maj() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progression.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0
}
onMounted(() => { maj(); window.addEventListener('scroll', maj, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', maj))
</script>

<template>
  <NotFoundView v-if="!e" />
  <div v-else>
    <div class="read-progress" aria-hidden="true" :style="{ transform: `scaleX(${progression})` }"></div>

    <section class="cs-hero" aria-labelledby="cs-titre">
      <div class="container">
        <div class="cs-hero__box" :class="`cs-hero__box--${e.theme}`">
          <span class="chip-blanche">{{ e.chip }}</span>
          <h1 id="cs-titre" class="cs-hero__title" :aria-label="e.nom">
            <span v-for="(l, i) in e.nom.split('')" :key="i" aria-hidden="true" class="lettre" :style="{ '--i': i }">{{ l }}</span>
          </h1>
          <p class="cs-hero__lead">{{ e.intro }}</p>
        </div>
        <dl class="infos">
          <div v-for="(info, i) in e.infos" :key="info.k" v-reveal="i * 60" class="info">
            <dt class="info__k">{{ info.k }}</dt>
            <dd class="info__v">{{ info.v }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="section" aria-labelledby="defi-titre">
      <div class="container split">
        <div v-reveal class="split__head">
          <span class="label">Le défi</span>
          <h2 id="defi-titre" class="h2">{{ e.defi.titre }}</h2>
        </div>
        <div v-reveal="80" class="split__body"><p>{{ e.defi.texte }}</p></div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="briques-titre">
      <div class="container">
        <div v-reveal class="section__head">
          <span class="label">Ce que j'ai construit</span>
          <h2 id="briques-titre" class="h2">Les briques de l'API</h2>
        </div>
        <div class="grid-briques">
          <article v-for="(b, i) in e.briques" :key="b.titre" v-reveal="(i % 2) * 80" class="brique">
            <span class="pastille" :class="`pastille--${b.couleur}`" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <div><h3>{{ b.titre }}</h3><p>{{ b.texte }}</p></div>
          </article>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="zoom-titre">
      <div class="container">
        <div class="split zoom">
          <div v-reveal class="split__head">
            <span class="label">Zoom technique</span>
            <h2 id="zoom-titre" class="h2">{{ e.zoom.titre }}</h2>
            <div class="split__body split__body--tight">
              <p v-for="p in e.zoom.paragraphes" :key="p">{{ p }}</p>
            </div>
          </div>
          <CodeBlock v-reveal="100" :code="e.zoom.code" :fichier="e.zoom.fichier" />
        </div>
        <RevenueDemo v-if="e.zoom.demo" v-reveal :commandes="e.zoom.demo" />
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="next-titre">
      <div class="container">
        <div v-reveal class="section__head">
          <span class="label">Et ensuite</span>
          <h2 id="next-titre" class="h2">Prochaines évolutions</h2>
        </div>
        <ul class="grid-next" role="list">
          <li v-for="(n, i) in e.evolutions" :key="n.texte" v-reveal="i * 80" class="next">
            <span class="next__tag">{{ n.tag }}</span>
            <p>{{ n.texte }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section" aria-label="Me contacter">
      <div class="container">
        <div v-reveal class="cta-band">
          <h2>{{ e.cta }}</h2>
          <RouterLink class="btn btn--violet" :to="{ name: 'home', query: { s: 'contact' } }">Parlons-en</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
