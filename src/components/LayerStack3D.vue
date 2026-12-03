<!-- Pile 3D du hero (Three.js, chargé à la demande).
     Les calques viennent de calques3d dans src/data/portfolio.js.
     - suit la souris, se soulève au survol, s'écarte au scroll
     - des « requêtes » corail font l'aller-retour entre l'interface et les données
     - version CSS affichée pendant le chargement ou sans WebGL
     - animations coupées si prefers-reduced-motion -->
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { calques3d } from '../data/portfolio.js'
import { motionReduit } from '../composables/useUi.js'

const stage = ref(null)
const labelsEl = ref(null)
const pret = ref(false)
const survol = ref(-1)
let nettoyage = () => {}

function webglOk() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

function formeArrondie(THREE, w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
  return s
}

onMounted(async () => {
  if (!webglOk()) return
  const THREE = await import('three')
  if (!stage.value) return // composant démonté pendant le chargement

  const reduit = motionReduit()
  const mobile = window.matchMedia('(max-width: 720px)').matches
  const n = calques3d.length

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2))
  renderer.shadowMap.enabled = !mobile
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.domElement.setAttribute('aria-hidden', 'true')
  stage.value.insertBefore(renderer.domElement, labelsEl.value)

  const scene = new THREE.Scene()
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  cam.position.set(10, 9, 10)
  cam.lookAt(0, 1.3, 0)

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e7f3, 2.2))
  const sun = new THREE.DirectionalLight(0xffffff, 1.9)
  sun.position.set(5, 12, 4)
  sun.castShadow = !mobile
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 })
  sun.shadow.radius = 6
  scene.add(sun)

  const sol = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.08 }))
  sol.rotation.x = -Math.PI / 2
  sol.position.y = -0.3
  sol.receiveShadow = true
  scene.add(sol)

  const pile = new THREE.Group()
  scene.add(pile)

  const geo = new THREE.ExtrudeGeometry(formeArrondie(THREE, 4.6, 4.6, 0.7), {
    depth: 0.32, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 10,
  })
  geo.rotateX(-Math.PI / 2)

  const plaques = calques3d.map((c, i) => {
    const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(c.couleur), roughness: 0.45, metalness: 0.05 })
    const m = new THREE.Mesh(geo, mat)
    m.castShadow = true
    m.receiveShadow = true
    m.userData = { i, lift: 0 }
    pile.add(m)
    return m
  })

  // Détails : tables en bas, endpoints au milieu, blocs d'interface en haut
  const blanc = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 })
  const bloc = (w, d, x, z, parent, h = 0.08) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), blanc)
    b.position.set(x, 0.42 + h / 2 - 0.04, z)
    b.castShadow = !mobile
    parent.add(b)
  }
  const haut = plaques[n - 1]
  const bas = plaques[0]
  bloc(3.2, 0.5, 0, -1.4, haut); bloc(1.5, 1.6, -0.85, 0.3, haut); bloc(1.5, 0.7, 0.85, -0.15, haut); bloc(1.5, 0.7, 0.85, 0.75, haut)
  if (n > 1) [-1.2, 0, 1.2].forEach((x) => bloc(0.8, 0.8, x, -1.2, bas, 0.22))
  plaques.slice(1, -1).forEach((p) => {
    ;[-1.3, 0, 1.3].forEach((x) => {
      const e = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 24), blanc)
      e.position.set(x, 0.44, 1.2)
      p.add(e)
    })
  })

  // Requêtes : de l'interface aux données, aller-retour
  const reqMat = new THREE.MeshStandardMaterial({ color: 0xff8a65, emissive: 0xff8a65, emissiveIntensity: 0.35, roughness: 0.3 })
  const requetes = [0, 1, 2].map((k) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 20), reqMat)
    s.userData = { x: [-1.3, 0, 1.3][k], phase: k / 3 }
    s.visible = n > 1
    pile.add(s)
    return s
  })

  // Étiquettes HTML (positionnées à chaque image)
  const tags = Array.from(labelsEl.value.children)

  // État
  let ecart = 0.5
  let ecartCible = 0.5
  const souris = { x: 0, y: 0 }
  const cible = { x: 0, y: 0 }
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const v = new THREE.Vector3()
  let visible = true
  let rafId = 0
  let enCours = false
  const t0 = performance.now()

  const kick = () => {
    if (!enCours) {
      enCours = true
      rafId = requestAnimationFrame(frame)
    }
  }

  function onMove(e) {
    const r = stage.value.getBoundingClientRect()
    ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1
    ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1
    if (e.pointerType === 'mouse') { cible.x = ndc.x; cible.y = ndc.y }
    ray.setFromCamera(ndc, cam)
    const hit = ray.intersectObjects(plaques, false)[0]
    survol.value = hit ? hit.object.userData.i : -1
    kick()
  }
  function onLeave() {
    cible.x = 0; cible.y = 0
    survol.value = -1
    kick()
  }
  function onScroll() {
    const r = stage.value.getBoundingClientRect()
    const p = Math.min(Math.max(-r.top / (r.height * 0.9), 0), 1)
    ecartCible = 0.5 + p * 0.5
    kick()
  }
  function taille() {
    const w = stage.value.clientWidth
    const h = stage.value.clientHeight
    renderer.setSize(w, h, false)
    const aspect = w / h
    const vue = 3.2 + n * 0.25
    Object.assign(cam, { left: -vue * aspect, right: vue * aspect, top: vue, bottom: -vue })
    cam.updateProjectionMatrix()
    kick()
  }
  const easeIO = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2)

  function frame(now) {
    const t = (now - t0) / 1000
    ecart += (ecartCible - ecart) * 0.12
    souris.x += (cible.x - souris.x) * 0.08
    souris.y += (cible.y - souris.y) * 0.08
    pile.rotation.y = souris.x * 0.35 + (reduit ? 0 : Math.sin(t * 0.4) * 0.06)
    pile.rotation.x = -souris.y * 0.08

    const gap = 0.55 + ecart * 1.25
    let bouge =
      Math.abs(ecartCible - ecart) > 0.001 || Math.abs(cible.x - souris.x) > 0.001 || Math.abs(cible.y - souris.y) > 0.001

    plaques.forEach((p, i) => {
      const lift = survol.value === i ? 0.45 : 0
      p.userData.lift += (lift - p.userData.lift) * 0.15
      if (Math.abs(lift - p.userData.lift) > 0.002) bouge = true
      const flotte = reduit ? 0 : Math.sin(t * 1.1 + i * 0.9) * 0.05
      p.position.y = i * gap + p.userData.lift + flotte
      p.material.emissive.setHex(survol.value === i ? 0x221a55 : 0x000000)
    })

    const yHaut = (n - 1) * gap + 0.8
    const yBas = 0.6
    requetes.forEach((s) => {
      const ph = reduit ? s.userData.phase : (t * 0.32 + s.userData.phase) % 1
      const aller = ph < 0.5 ? ph * 2 : (1 - ph) * 2
      s.position.set(s.userData.x, yBas + (yHaut - yBas) * (1 - easeIO(aller)), 1.2)
      s.scale.setScalar(0.8 + 0.4 * Math.sin(ph * Math.PI))
    })

    renderer.render(scene, cam)

    const r = stage.value.getBoundingClientRect()
    plaques.forEach((p, i) => {
      v.set(2.5, 0.2, -2.3)
      p.localToWorld(v)
      v.project(cam)
      const x = Math.min((v.x * 0.5 + 0.5) * r.width, r.width - 76)
      const y = (-v.y * 0.5 + 0.5) * r.height
      tags[i].style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    })

    if (visible && (bouge || !reduit)) rafId = requestAnimationFrame(frame)
    else enCours = false
  }

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) kick()
  })
  io.observe(stage.value)
  stage.value.addEventListener('pointermove', onMove)
  stage.value.addEventListener('pointerleave', onLeave)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', taille)

  taille()
  onScroll()
  pret.value = true
  kick()

  nettoyage = () => {
    cancelAnimationFrame(rafId)
    io.disconnect()
    stage.value?.removeEventListener('pointermove', onMove)
    stage.value?.removeEventListener('pointerleave', onLeave)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', taille)
    scene.traverse((o) => {
      o.geometry?.dispose()
      if (o.material) [].concat(o.material).forEach((m) => m.dispose())
    })
    renderer.dispose()
    renderer.domElement.remove()
  }
})

onBeforeUnmount(() => nettoyage())

const etiquette = (c) => `${c.nom} · ${c.outil}`
</script>

<template>
  <div
    ref="stage"
    class="stage3d"
    :class="{ 'is-ready': pret }"
    role="img"
    :aria-label="`Pile 3D de ${calques3d.length} calques : ${calques3d.map(etiquette).reverse().join(', ')}, traversée par des requêtes.`"
  >
    <!-- Version CSS : visible pendant le chargement de Three.js ou sans WebGL -->
    <div class="stage3d__fallback" aria-hidden="true">
      <span
        v-for="(c, i) in calques3d"
        :key="c.nom"
        class="stage3d__plate"
        :style="{ '--c': c.couleur, '--i': i }"
      ></span>
    </div>

    <div ref="labelsEl" class="stage3d__labels" aria-hidden="true">
      <span
        v-for="(c, i) in calques3d"
        :key="c.nom"
        class="tag3d"
        :class="{ 'is-hot': survol === i }"
        :style="{ '--i': i, '--n': calques3d.length }"
      ><i :style="{ background: c.couleur }"></i>{{ c.nom }} <span class="mono">{{ c.outil }}</span></span>
    </div>

    <slot />
  </div>
</template>
