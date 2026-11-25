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

/* ---- Thème clair / sombre ----
   L'attribut data-theme est posé avant le rendu par le script de index.html. */
const CLE_THEME = 'theme'
const themeSysteme = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
function themeEnregistre() {
  try { return localStorage.getItem(CLE_THEME) } catch { return null }
}
export const theme = ref(document.documentElement.dataset.theme || themeEnregistre() || themeSysteme())

function appliquerTheme(t) {
  document.documentElement.dataset.theme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#0D0B1A' : '#5B3DF5')
}
appliquerTheme(theme.value)

// Suit le système tant que le visiteur n'a pas choisi lui-même
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (themeEnregistre()) return
  theme.value = themeSysteme()
  appliquerTheme(theme.value)
})

export function basculerTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  appliquerTheme(theme.value)
  try { localStorage.setItem(CLE_THEME, theme.value) } catch { /* stockage indisponible : le choix vaut pour la session */ }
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
