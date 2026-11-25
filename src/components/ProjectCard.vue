<!-- Carte projet : léger effet 3D et halo qui suivent la souris -->
<script setup>
import { ref, computed } from 'vue'
import { motionReduit } from '../composables/useUi.js'

const props = defineProps({ projet: { type: Object, required: true }, techActive: String })
const emit = defineEmits(['techno'])
const carte = ref(null)
const lienExterne = computed(() => /^https?:\/\//.test(props.projet.lien?.url || ''))

function bouger(e) {
  if (e.pointerType !== 'mouse' || motionReduit()) return
  const r = carte.value.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  carte.value.style.setProperty('--mx', `${x * 100}%`)
  carte.value.style.setProperty('--my', `${y * 100}%`)
  carte.value.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
  carte.value.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
}
function sortir() {
  carte.value.style.setProperty('--rx', '0deg')
  carte.value.style.setProperty('--ry', '0deg')
}
</script>

<template>
  <li ref="carte" class="card card--tilt" @pointermove="bouger" @pointerleave="sortir">
    <div class="card__head" :class="`card__head--${projet.theme}`">
      <span class="chip-blanche">{{ projet.structure }}</span>
      <h3 class="card__name">{{ projet.nom }}</h3>
    </div>
    <div class="card__body">
      <p class="card__sub"><Txt :t="projet.sousTitre" /></p>
      <p class="card__desc"><Txt :t="projet.description" /></p>
      <ul class="card__tech" role="list" aria-label="Technologies">
        <li v-for="t in projet.technos" :key="t">
          <span v-if="t.startsWith('[')" class="ph">{{ t }}</span>
          <button
            v-else
            type="button"
            class="tech-btn"
            :class="{ 'is-active': techActive === t }"
            :aria-pressed="String(techActive === t)"
            :title="`Voir les projets en ${t}`"
            @click="emit('techno', t)"
          >{{ t }}</button>
        </li>
      </ul>
      <div v-if="projet.lien || projet.site" class="card__links">
        <RouterLink v-if="projet.lien?.route" class="card__link" :to="projet.lien.route">
          {{ projet.lien.label }} <span class="arrow" aria-hidden="true">→</span>
        </RouterLink>
        <a v-else-if="lienExterne" class="card__link" :href="projet.lien.url" target="_blank" rel="noopener">
          {{ projet.lien.label }} <span class="arrow" aria-hidden="true">↗</span><span class="sr-only"> {{ projet.nom }} (nouvel onglet)</span>
        </a>
        <span v-else-if="projet.lien" class="card__link card__link--todo" title="Ajoute l'URL dans src/data/portfolio.js">
          {{ projet.lien.label }} <span class="ph">{{ projet.lien.url }}</span>
        </span>
        <a v-if="projet.site" class="card__link card__link--ext" :href="projet.site" target="_blank" rel="noopener">
          Voir le site <span class="arrow" aria-hidden="true">↗</span><span class="sr-only"> {{ projet.nom }} (nouvel onglet)</span>
        </a>
      </div>
    </div>
  </li>
</template>
