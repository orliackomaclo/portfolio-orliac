<!-- Sphère de technos qui tourne autour du badge (CSS + JS, sans librairie).
     Glisser pour tourner (avec inertie), flèches du clavier quand elle a le focus,
     boutons de catégorie pour en isoler une. Les données viennent de `stack`. -->
<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { stack, profil } from '../data/portfolio.js'
import { motionReduit } from '../composables/useUi.js'

const orbit = ref(null)
const focusCat = ref(null)

// Une puce par outil, réparties sur une sphère (spirale de Fibonacci)
const items = computed(() => {
  const liste = stack.flatMap((s) => s.outils.map((o) => ({ nom: o, cat: s.couleur })))
  const n = liste.length
  return liste.map((it, i) => {
    const y = n > 1 ? 1 - (i / (n - 1)) * 2 : 0
    const r = Math.sqrt(1 - y * y)
    const th = Math.PI * (3 - Math.sqrt(5)) * i
    return { ...it, ph: it.nom.startsWith('['), x: Math.cos(th) * r, y, z: Math.sin(th) * r }
  })
})

const els = ref([])
let rotX = -0.3
let rotY = 0
let velX = 0
let velY = 0
let drag = null
let raf = 0
let enCours = false
let visible = true
let io
const vitesseAuto = () => (motionReduit() ? 0 : 0.004)

function kick() {
  if (!enCours) {
    enCours = true
    raf = requestAnimationFrame(frame)
  }
}

function frame() {
  if (!drag) {
    velY += (vitesseAuto() - velY) * 0.03
    velX *= 0.94
    rotY += velY
    rotX += velX
  }
  rotX = Math.max(-1.2, Math.min(1.2, rotX))
  const R = (orbit.value?.clientWidth || 400) * 0.4
  const cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX)
  items.value.forEach((o, i) => {
    const el = els.value[i]
    if (!el) return
    const x1 = o.x * cy - o.z * sy
    const z1 = o.x * sy + o.z * cy
    const y2 = o.y * cx - z1 * sx
    const z2 = o.y * sx + z1 * cx
    const s = 0.62 + (z2 + 1) * 0.28
    const actif = !focusCat.value || o.cat === focusCat.value
    el.style.transform = `translate(-50%, -50%) translate3d(${(x1 * R).toFixed(1)}px, ${(y2 * R).toFixed(1)}px, 0) scale(${s.toFixed(3)})`
    el.style.opacity = (actif ? 0.25 + (z2 + 1) * 0.375 : 0.08).toFixed(2)
    el.style.zIndex = String(Math.round((z2 + 1) * 50) + (z2 > -0.1 ? 10 : 0))
    el.classList.toggle('is-focus', !!focusCat.value && o.cat === focusCat.value)
  })
  const encore = drag || Math.abs(velX) > 0.0005 || Math.abs(velY) > 0.0005
  if (visible && encore) raf = requestAnimationFrame(frame)
  else enCours = false
}

function down(e) {
  drag = { x: e.clientX, y: e.clientY }
  orbit.value.setPointerCapture(e.pointerId)
  kick()
}
function move(e) {
  if (!drag) return
  velY = (e.clientX - drag.x) * 0.006
  velX = (e.clientY - drag.y) * 0.006
  rotY += velY
  rotX += velX
  drag = { x: e.clientX, y: e.clientY }
}
function up() {
  drag = null
  kick()
}
function clavier(e) {
  const pas = 0.06
  if (e.key === 'ArrowLeft') velY = -pas
  else if (e.key === 'ArrowRight') velY = pas
  else if (e.key === 'ArrowUp') velX = -pas
  else if (e.key === 'ArrowDown') velX = pas
  else return
  e.preventDefault()
  kick()
}
function choisir(cat) {
  focusCat.value = focusCat.value === cat ? null : cat
  kick()
}

onMounted(() => {
  io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) kick()
  })
  io.observe(orbit.value)
  window.addEventListener('resize', kick)
  kick()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
  window.removeEventListener('resize', kick)
})
</script>

<template>
  <div class="stack-orbit">
    <div class="stack-orbit__side">
    <slot />
    <div class="stack-orbit__legend" role="group" aria-label="Isoler une catégorie">
      <button
        v-for="s in stack"
        :key="s.couleur"
        type="button"
        class="legend-btn"
        :class="`legend-btn--${s.couleur}`"
        :aria-pressed="String(focusCat === s.couleur)"
        :data-dim="focusCat && focusCat !== s.couleur ? 'true' : null"
        @click="choisir(s.couleur)"
      >
        {{ s.titre }} <span class="legend-btn__n">{{ s.outils.length }}</span>
      </button>
    </div>
    </div>

    <div
      ref="orbit"
      class="orbit"
      tabindex="0"
      aria-label="Sphère des outils : glisse ou utilise les flèches du clavier pour la faire tourner"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="up"
      @keydown="clavier"
    >
      <div class="orbit__ring" aria-hidden="true"></div>
      <div class="orbit__core" aria-hidden="true">{{ profil.initiales }}</div>
      <span
        v-for="(o, i) in items"
        :key="o.nom + i"
        :ref="(el) => (els[i] = el)"
        class="orb"
        :class="[`orb--${o.cat}`, { 'orb--ph': o.ph }]"
        aria-hidden="true"
      >{{ o.nom }}</span>
    </div>

    <!-- Liste lisible par les lecteurs d'écran -->
    <ul class="sr-only">
      <li v-for="s in stack" :key="s.titre">{{ s.titre }} : {{ s.outils.join(', ') }}</li>
    </ul>
  </div>
</template>
