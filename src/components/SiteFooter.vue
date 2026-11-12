<script setup>
import { profil } from '../data/portfolio.js'
const annee = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© {{ annee }} {{ profil.nom }}</p>
      <p>{{ profil.ville }}</p>
    </div>
  </footer>
</template>
