<!-- Terminal interactif : rejoue des appels à l'API QuickEat.
     Défile tout seul, s'arrête dès que le visiteur choisit un onglet. -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { requetesApi } from '../data/portfolio.js'
import { motionReduit } from '../composables/useUi.js'

const courant = ref(0)
const tape = ref(requetesApi[0].commande)
const reponseVisible = ref(true)
const enCours = ref(false)
let timers = []
let auto = true
let survol = false

const attendre = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)))
const nettoyer = () => { timers.forEach(clearTimeout); timers = [] }

async function jouer(i) {
  nettoyer()
  courant.value = i
  const req = requetesApi[i]
  if (motionReduit()) {
    tape.value = req.commande
    reponseVisible.value = true
    return
  }
  enCours.value = true
  reponseVisible.value = false
  tape.value = ''
  await attendre(300)
  for (let c = 1; c <= req.commande.length; c++) {
    tape.value = req.commande.slice(0, c)
    await attendre(28 + Math.random() * 45)
  }
  await attendre(380)
  reponseVisible.value = true
  enCours.value = false
  if (auto) {
    await attendre(5200)
    while (survol) await attendre(400)
    if (auto) jouer((i + 1) % requetesApi.length)
  }
}

function choisir(i) {
  auto = false
  jouer(i)
}

onMounted(() => { if (!motionReduit()) jouer(0) })
onBeforeUnmount(nettoyer)
</script>

<template>
  <div class="terminal" @mouseenter="survol = true" @mouseleave="survol = false">
    <div class="terminal__tabs" role="group" aria-label="Choisir une requête à rejouer">
      <button
        v-for="(r, i) in requetesApi"
        :key="r.id"
        type="button"
        class="terminal__tab"
        :aria-pressed="String(i === courant)"
        @click="choisir(i)"
      >{{ r.label }}</button>
    </div>
    <div class="terminal__screen">
      <div class="terminal__line"><span class="terminal__prompt">$</span> {{ tape }}<span v-if="enCours" class="caret" aria-hidden="true"></span></div>
      <div class="terminal__line" :style="{ visibility: reponseVisible ? 'visible' : 'hidden' }">
        <span class="terminal__ok">{{ requetesApi[courant].statut }}</span>
        <span class="terminal__muted"> · </span>{{ requetesApi[courant].reponse }}<span v-if="!enCours && reponseVisible" class="caret" aria-hidden="true"></span>
      </div>
    </div>
  </div>
</template>
