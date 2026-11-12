import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' : le build fonctionne sur GitHub Pages (https://pseudo.github.io/depot/)
// comme sur un domaine perso, sans rien changer.
export default defineConfig({
  plugins: [vue()],
  base: './',
})
