/* Directive v-reveal : apparition douce au scroll.
   L'élément reste visible si les animations sont désactivées
   (prefers-reduced-motion) ou si IntersectionObserver manque.
   Usage : <div v-reveal> ou <div v-reveal="120"> (délai en ms). */
const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer
function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible')
          observer.unobserve(e.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

export const reveal = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (reduit() || !('IntersectionObserver' in window)) {
      el.classList.add('is-visible')
      return
    }
    document.documentElement.classList.add('reveal-ready')
    if (binding.value) el.style.setProperty('--delay', `${binding.value}ms`)
    getObserver().observe(el)
    // Filet de sécurité : rien ne reste caché
    setTimeout(() => el.classList.add('is-visible'), 3500)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
