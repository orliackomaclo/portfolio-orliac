<!-- Chiffre qui s'anime de 0 à sa valeur quand il apparaît à l'écran -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { motionReduit } from '../composables/useUi.js'

const props = defineProps({ valeur: { type: [Number, String], required: true }, label: String })
const estNombre = typeof props.valeur === 'number'
const affiche = ref(estNombre ? 0 : props.valeur)
const el = ref(null)
let obs

function animer() {
  const debut = performance.now()
  const duree = 1200
  const tick = (t) => {
    const p = Math.min((t - debut) / duree, 1)
    affiche.value = Math.round(props.valeur * (1 - Math.pow(1 - p, 3)))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => {
  if (!estNombre) return
  if (motionReduit() || !('IntersectionObserver' in window)) return (affiche.value = props.valeur)
  obs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { animer(); obs.disconnect() }
  })
  obs.observe(el.value)
})
onBeforeUnmount(() => obs?.disconnect())
</script>

<template>
  <li ref="el" class="stat">
    <span class="stat__num" :aria-label="String(valeur)"><Txt :t="affiche" /></span>
    <span class="stat__lbl">{{ label }}</span>
  </li>
</template>
