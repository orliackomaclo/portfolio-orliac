import { ref, nextTick } from 'vue'
import router from '../router.js'

export const motionReduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---- Toast global ---- */
export const toast = ref({ texte: '', visible: false })
let toastTimer
export function afficherToast(texte) {
  toast.value = { texte, visible: true }
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value.visible = false), 2600)
}

/* ---- Palette de commandes ---- */
export const paletteOuverte = ref(false)

/* ---- Aller à une section de l'accueil, depuis n'importe quelle page ---- */
export async function allerA(id) {
  if (router.currentRoute.value.name !== 'home') {
    await router.push({ name: 'home' })
    await nextTick()
    await new Promise((r) => setTimeout(r, 60))
  }
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: motionReduit() ? 'auto' : 'smooth', block: 'start' })
  const focusable = el.querySelector('h2, h1')
  if (focusable) {
    focusable.setAttribute('tabindex', '-1')
    focusable.focus({ preventScroll: true })
  }
}

/* ---- Copier dans le presse-papiers ---- */
export async function copier(texte, message = 'Copié dans le presse-papiers') {
  try {
    await navigator.clipboard.writeText(texte)
    afficherToast(message)
  } catch {
    afficherToast(`Copie impossible ici : ${texte}`)
  }
}
