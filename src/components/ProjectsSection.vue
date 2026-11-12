<script setup>
import { ref, computed } from 'vue'
import { projets, filtres } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.vue'

const filtre = ref('tous')
const techno = ref('')

const visibles = computed(() =>
  projets.filter(
    (p) =>
      (filtre.value === 'tous' || p.groupes.includes(filtre.value)) &&
      (!techno.value || p.technos.includes(techno.value)),
  ),
)
const compteur = (id) => (id === 'tous' ? projets.length : projets.filter((p) => p.groupes.includes(id)).length)

function choisirTechno(t) {
  techno.value = techno.value === t ? '' : t
}
</script>

<template>
  <section id="projets" class="section section--alt" aria-labelledby="projets-titre">
    <div class="container">
      <div class="projets__top">
        <div v-reveal class="section__head">
          <span class="label">Projets</span>
          <h2 id="projets-titre" class="h2">Ce que j'ai construit</h2>
        </div>
        <div v-reveal="80" class="filters" role="group" aria-label="Filtrer les projets">
          <button
            v-for="f in filtres"
            :key="f.id"
            class="filter"
            type="button"
            :aria-pressed="String(filtre === f.id)"
            @click="filtre = f.id"
          >
            {{ f.label }} <span class="filter__count">{{ compteur(f.id) }}</span>
          </button>
        </div>
      </div>

      <Transition name="fade">
        <p v-if="techno" class="tech-filter">
          Projets en <strong class="mono">{{ techno }}</strong>
          <button type="button" class="tech-filter__clear" @click="techno = ''">Retirer ce filtre <span aria-hidden="true">×</span></button>
        </p>
      </Transition>

      <p class="sr-only" aria-live="polite">{{ visibles.length }} projet{{ visibles.length > 1 ? 's' : '' }} affiché{{ visibles.length > 1 ? 's' : '' }}</p>

      <TransitionGroup tag="ul" name="grille" class="grid-projets" role="list">
        <ProjectCard
          v-for="p in visibles"
          :key="p.slug"
          :projet="p"
          :tech-active="techno"
          @techno="choisirTechno"
        />
      </TransitionGroup>
      <p v-if="!visibles.length" class="empty-filter">Aucun projet ne correspond à ces filtres.</p>
    </div>
  </section>
</template>
