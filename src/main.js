import { createApp } from 'vue'
import App from './App.vue'
import router from './router.js'
import { reveal } from './composables/reveal.js'
import Txt from './components/Txt.vue'
import './assets/main.css'

createApp(App)
  .use(router)
  .directive('reveal', reveal)
  .component('Txt', Txt)
  .mount('#app')
