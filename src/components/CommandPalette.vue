<!-- Palette de commandes (Ctrl+K / ⌘K) : navigation et actions rapides au clavier -->
<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { paletteOuverte, allerA, copier, theme, basculerTheme } from '../composables/useUi.js'
import { profil, projets } from '../data/portfolio.js'

const router = useRouter()
const requete = ref('')
const index = ref(0)
const inputRef = ref(null)
let focusAvant = null

const actions = computed(() => [
  { groupe: 'Aller à', label: 'Projets', hint: 'Section', run: () => allerA('projets') },
  { groupe: 'Aller à', label: 'Parcours', hint: 'Section', run: () => allerA('parcours') },
  { groupe: 'Aller à', label: 'Stack', hint: 'Section', run: () => allerA('stack') },
  { groupe: 'Aller à', label: 'Contact', hint: 'Section', run: () => allerA('contact') },
  ...projets
    .filter((p) => p.lien?.route)
    .map((p) => ({ groupe: 'Projets', label: `Étude de cas ${p.nom}`, hint: p.sousTitre, run: () => router.push(p.lien.route) })),
  { groupe: 'Actions', label: "Copier l'adresse email", hint: profil.email, run: () => copier(profil.email, 'Email copié') },
  { groupe: 'Actions', label: theme.value === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre', hint: 'Thème', run: basculerTheme },
  { groupe: 'Actions', label: 'Télécharger le CV', hint: 'PDF', run: () => window.open(profil.cv, '_blank') },
  { groupe: 'Actions', label: 'Écrire sur WhatsApp', hint: profil.telephone.label, run: () => window.open(profil.telephone.whatsapp, '_blank', 'noopener') },
  { groupe: 'Actions', label: 'Ouvrir LinkedIn', hint: 'Nouvel onglet', run: () => window.open(profil.linkedin.url, '_blank', 'noopener') },
  { groupe: 'Actions', label: 'Ouvrir GitHub', hint: 'Nouvel onglet', run: () => window.open(profil.github.url, '_blank', 'noopener') },
])

const normaliser = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
const resultats = computed(() => {
  const q = normaliser(requete.value.trim())
  if (!q) return actions.value
  return actions.value.filter((a) => normaliser(`${a.label} ${a.hint} ${a.groupe}`).includes(q))
})

watch(requete, () => (index.value = 0))
watch(paletteOuverte, async (v) => {
  if (v) {
    focusAvant = document.activeElement
    requete.value = ''
    index.value = 0
    document.body.style.overflow = 'hidden'
    await nextTick()
    inputRef.value?.focus()
  } else {
    document.body.style.overflow = ''
    focusAvant?.focus?.()
  }
})

function fermer() {
  paletteOuverte.value = false
}
function executer(a) {
  if (!a) return
  fermer()
  setTimeout(a.run, 30)
}
function onKey(e) {
  const n = resultats.value.length
  if (e.key === 'ArrowDown') { e.preventDefault(); index.value = (index.value + 1) % Math.max(n, 1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); index.value = (index.value - 1 + n) % Math.max(n, 1) }
  else if (e.key === 'Enter') { e.preventDefault(); executer(resultats.value[index.value]) }
  else if (e.key === 'Escape') { e.preventDefault(); fermer() }
  else if (e.key === 'Tab') { e.preventDefault() } // garde le focus dans la palette
}
</script>

<template>
  <Transition name="palette">
    <div v-if="paletteOuverte" class="palette-voile" @mousedown.self="fermer">
      <div class="palette" role="dialog" aria-modal="true" aria-label="Palette de commandes" @keydown="onKey">
        <div class="palette__search">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <label for="palette-input" class="sr-only">Rechercher une section ou une action</label>
          <input
            id="palette-input"
            ref="inputRef"
            v-model="requete"
            type="text"
            placeholder="Aller à une section, copier l'email…"
            autocomplete="off"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-liste"
            :aria-activedescendant="resultats.length ? `palette-opt-${index}` : null"
          >
          <kbd>Échap</kbd>
        </div>
        <ul id="palette-liste" class="palette__list" role="listbox">
          <li
            v-for="(a, i) in resultats"
            :id="`palette-opt-${i}`"
            :key="a.label"
            role="option"
            :aria-selected="i === index"
            :class="{ 'is-active': i === index }"
            @mousemove="index = i"
            @click="executer(a)"
          >
            <span class="palette__groupe">{{ a.groupe }}</span>
            <span class="palette__label">{{ a.label }}</span>
            <span class="palette__hint">{{ a.hint }}</span>
          </li>
          <li v-if="!resultats.length" class="palette__vide">Aucun résultat pour « {{ requete }} ».</li>
        </ul>
        <p class="palette__aide"><kbd>↑</kbd><kbd>↓</kbd> pour choisir · <kbd>Entrée</kbd> pour valider</p>
      </div>
    </div>
  </Transition>
</template>
