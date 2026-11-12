<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import CommandPalette from './components/CommandPalette.vue'
import ToastMessage from './components/ToastMessage.vue'
import { paletteOuverte } from './composables/useUi.js'

// Ctrl+K / Cmd+K ouvre la palette de commandes
function onKey(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    paletteOuverte.value = !paletteOuverte.value
  }
}
function sauterAuContenu() {
  document.getElementById('contenu')?.focus()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <a class="skip-link" href="#contenu" @click.prevent="sauterAuContenu">Aller au contenu</a>
  <SiteHeader />
  <RouterView v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <main id="contenu" tabindex="-1" :key="route.path">
        <component :is="Component" />
      </main>
    </Transition>
  </RouterView>
  <SiteFooter />
  <CommandPalette />
  <ToastMessage />
</template>
