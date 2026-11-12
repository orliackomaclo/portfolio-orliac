<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import HeroSection from '../components/HeroSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ParcoursSection from '../components/ParcoursSection.vue'
import StackSection from '../components/StackSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { allerA } from '../composables/useUi.js'

const route = useRoute()
const router = useRouter()
// Retour depuis une étude de cas : ?s=projets fait défiler jusqu'à la section
onMounted(() => {
  const s = route.query.s
  if (s) {
    setTimeout(() => allerA(String(s)), 120)
    router.replace({ name: 'home' })
  }
})
</script>

<template>
  <HeroSection />
  <ProjectsSection />
  <ParcoursSection />
  <StackSection />
  <ContactSection />
</template>
