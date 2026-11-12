<!-- Démo interactive : revenu calculé côté client (avant) vs règle serveur (après) -->
<script setup>
import { ref, computed, watch } from 'vue'
import { motionReduit } from '../composables/useUi.js'

const props = defineProps({ commandes: { type: Array, required: true } })
const libelles = { payee: 'payée', servie: 'servie', en_cuisine: 'en cuisine', annulee: 'annulée' }
const statuts = Object.keys(libelles)

const mode = ref('apres') // avant | apres
const filtreClient = ref(['payee', 'servie', 'en_cuisine']) // ce que le front envoyait

const comptees = computed(() =>
  props.commandes.filter((c) => (mode.value === 'apres' ? c.statut === 'payee' : filtreClient.value.includes(c.statut))),
)
const total = computed(() => comptees.value.reduce((s, c) => s + c.total, 0))
const vrai = computed(() => props.commandes.filter((c) => c.statut === 'payee').reduce((s, c) => s + c.total, 0))
const ecart = computed(() => total.value - vrai.value)

const affiche = ref(total.value)
watch(total, (cible) => {
  if (motionReduit()) return (affiche.value = cible)
  const depart = affiche.value
  const t0 = performance.now()
  const tick = (t) => {
    const p = Math.min((t - t0) / 600, 1)
    affiche.value = Math.round(depart + (cible - depart) * (1 - Math.pow(1 - p, 3)))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})

// espace insécable classique : certaines polices n'ont pas l'espace fine
const fcfa = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/\u202f/g, '\u00a0') + '\u00a0F'
const estComptee = (c) => comptees.value.includes(c)
</script>

<template>
  <div class="demo">
    <div class="demo__head">
      <p class="demo__title">Essaie : historique du restaurant n° 7</p>
      <div class="segmented" role="group" aria-label="Mode de calcul">
        <button type="button" :aria-pressed="String(mode === 'avant')" @click="mode = 'avant'">Avant · filtre client</button>
        <button type="button" :aria-pressed="String(mode === 'apres')" @click="mode = 'apres'">Après · règle serveur</button>
      </div>
    </div>

    <fieldset class="demo__filtres" :disabled="mode === 'apres'">
      <legend>Statuts envoyés par le front</legend>
      <label v-for="s in statuts" :key="s" class="demo__check">
        <input v-model="filtreClient" type="checkbox" :value="s">
        <span>{{ libelles[s] }}</span>
      </label>
      <span v-if="mode === 'apres'" class="demo__lock">ignorés : le serveur impose « payée »</span>
    </fieldset>

    <div class="demo__table-wrap">
      <table class="demo__table">
        <caption class="sr-only">Commandes du jour et prise en compte dans le revenu</caption>
        <thead><tr><th scope="col">Commande</th><th scope="col">Table</th><th scope="col">Statut</th><th scope="col" class="num">Total</th></tr></thead>
        <tbody>
          <tr v-for="c in commandes" :key="c.id" :class="{ 'is-counted': estComptee(c), 'is-wrong': estComptee(c) && c.statut !== 'payee' }">
            <td class="mono">#{{ c.id }}</td>
            <td>{{ c.table }}</td>
            <td><span class="statut" :class="`statut--${c.statut}`">{{ libelles[c.statut] }}</span></td>
            <td class="num mono">{{ fcfa(c.total) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="demo__total" :class="{ 'is-wrong': ecart !== 0 }">
      <div>
        <p class="demo__total-k">Revenu affiché</p>
        <p class="demo__total-v mono">{{ fcfa(affiche) }}</p>
      </div>
      <p class="demo__verdict" aria-live="polite">
        <template v-if="ecart > 0">{{ fcfa(ecart) }} comptés à tort : ces commandes ne sont pas réglées.</template>
        <template v-else-if="ecart < 0">{{ fcfa(-ecart) }} de commandes payées oubliés.</template>
        <template v-else>Juste : seules les commandes payées comptent.</template>
      </p>
    </div>
  </div>
</template>
