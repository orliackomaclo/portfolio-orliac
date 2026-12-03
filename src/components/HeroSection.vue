<script setup>
import { profil, hero } from '../data/portfolio.js'
import { allerA } from '../composables/useUi.js'
import StatCounter from './StatCounter.vue'
import ApiTerminal from './ApiTerminal.vue'
import LayerStack3D from './LayerStack3D.vue'
</script>

<template>
  <section class="hero" aria-labelledby="hero-titre">
    <div class="hero__glow" aria-hidden="true"></div>
    <div class="container hero__grid">
      <div class="hero__text">
        <span v-if="profil.disponible" class="chip-dispo"><span class="dot" aria-hidden="true"></span>Disponible pour de nouveaux projets</span>
        <h1 id="hero-titre" class="hero__title">
          <span class="line-in" style="--i:0">{{ hero.titreAvant }}</span><strong class="line-in" style="--i:1">{{ hero.titreFort }}</strong><span class="line-in" style="--i:2">{{ hero.titreApres }}</span>
        </h1>
        <p class="hero__lead">{{ hero.intro }}</p>
        <div class="hero__actions">
          <a class="btn btn--violet" href="#projets" @click.prevent="allerA('projets')">Voir mes projets</a>
          <a class="btn btn--outline" :href="profil.cv" target="_blank" rel="noopener" download>
            Télécharger mon CV
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </div>

      <div class="hero__visual">
        <LayerStack3D class="hero__stage" />
        <ApiTerminal class="terminal--float" />
      </div>
    </div>

    <!-- Carte profil et stats, sous le hero -->
    <div class="container">
      <div class="profile-strip">
        <div class="profile-strip__who">
          <div class="profile__photo profile__photo--sm">
            <img v-if="profil.photo" :src="profil.photo" :alt="`Portrait de ${profil.nom}`" width="88" height="88">
            <span v-else>[Ta photo]</span>
          </div>
          <div>
            <p class="profile__name">{{ profil.nom }}</p>
            <p class="profile__role">{{ profil.titre }} · {{ profil.ville }}</p>
          </div>
        </div>
        <ul class="stats stats--strip" role="list">
          <StatCounter v-for="s in hero.stats" :key="s.label" :valeur="s.valeur" :label="s.label" />
        </ul>
      </div>
    </div>
  </section>
</template>
