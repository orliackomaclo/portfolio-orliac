<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { profil } from '../data/portfolio.js'
import { allerA, theme, basculerTheme } from '../composables/useUi.js'

const route = useRoute()
const surAccueil = computed(() => route.name === 'home')
const ouvert = ref(false)
const scrolle = ref(false)
const actif = ref('')
const liens = [
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'stack', label: 'Stack' },
]
const burgerRef = ref(null)

function naviguer(id) {
  ouvert.value = false
  allerA(id)
}

function onScroll() {
  scrolle.value = window.scrollY > 8
  if (!surAccueil.value) return (actif.value = '')
  const milieu = window.innerHeight * 0.45
  let courant = ''
  for (const l of liens) {
    const el = document.getElementById(l.id)
    if (el && el.getBoundingClientRect().top <= milieu) courant = l.id
  }
  const contact = document.getElementById('contact')
  if (contact && contact.getBoundingClientRect().top <= milieu) courant = ''
  actif.value = courant
}
function onKey(e) {
  if (e.key === 'Escape' && ouvert.value) {
    ouvert.value = false
    burgerRef.value?.focus()
  }
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
watch(() => route.fullPath, () => { ouvert.value = false; setTimeout(onScroll, 50) })
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolle }">
    <div class="container header-inner">
      <RouterLink class="brand" :to="{ name: 'home' }" :aria-label="`${profil.nom}, page d'accueil`">
        <span class="brand__badge" aria-hidden="true">{{ profil.initiales }}</span>
        <span>{{ profil.nom }}</span>
      </RouterLink>

      <div class="header-actions">
      <template v-if="surAccueil">
        <button
          ref="burgerRef"
          class="burger"
          type="button"
          :aria-expanded="String(ouvert)"
          aria-controls="nav-principale"
          :aria-label="ouvert ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="ouvert = !ouvert"
        >
          <span class="burger__lines" aria-hidden="true"></span>
        </button>
        <nav id="nav-principale" class="nav" :class="{ 'is-open': ouvert }" aria-label="Navigation principale">
          <ul class="nav__list">
            <li v-for="l in liens" :key="l.id">
              <a :href="`#${l.id}`" :aria-current="actif === l.id ? 'true' : null" @click.prevent="naviguer(l.id)">{{ l.label }}</a>
            </li>
          </ul>
          <a class="btn btn--nuit btn--sm" href="#contact" @click.prevent="naviguer('contact')">Me contacter</a>
        </nav>
      </template>

      <RouterLink v-else class="btn btn--outline btn--sm" :to="{ name: 'home', query: { s: 'projets' } }">
        <span aria-hidden="true">←</span> Tous les projets
      </RouterLink>

      <button
        class="theme-btn"
        type="button"
        :aria-pressed="String(theme === 'dark')"
        aria-label="Mode sombre"
        :title="theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'"
        @click="basculerTheme"
      >
        <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
        </svg>
      </button>
      </div>
    </div>
  </header>
</template>
