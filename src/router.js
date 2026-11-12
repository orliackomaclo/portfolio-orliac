import { createRouter, createWebHashHistory, createMemoryHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

/* Mode "hash" (URL du type /#/etude-de-cas/quickeat) : marche sur GitHub Pages
   sans configuration serveur. VITE_ROUTER=memory sert uniquement aux aperçus. */
const history =
  import.meta.env.VITE_ROUTER === 'memory' ? createMemoryHistory() : createWebHashHistory()

const router = createRouter({
  history,
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { titre: 'Orliac Komaclo · Développeur web à Cotonou' } },
    {
      path: '/etude-de-cas/:slug',
      name: 'etude',
      component: () => import('./views/CaseStudyView.vue'),
      props: true,
    },
    { path: '/:pathMatch(.*)*', name: 'introuvable', component: () => import('./views/NotFoundView.vue'), meta: { titre: 'Page introuvable · Orliac Komaclo' } },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta.titre) document.title = to.meta.titre
})

export default router
