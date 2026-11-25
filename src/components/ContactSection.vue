<script setup>
import { reactive, ref, computed } from 'vue'
import { profil, contact } from '../data/portfolio.js'
import { copier } from '../composables/useUi.js'

const MAX = 1000
const form = reactive({ nom: '', email: '', message: '' })
const touche = reactive({ nom: false, email: false, message: false })
const etat = ref('idle') // idle | envoi | ok | erreur
const retour = ref('')

const emailValide = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
const erreurs = computed(() => ({
  nom: !form.nom.trim() ? 'Indique ton nom.' : '',
  email: !form.email.trim() ? 'Indique ton email.' : !emailValide(form.email.trim()) ? 'Cet email ne semble pas valide (ex. toi@exemple.com).' : '',
  message: form.message.trim().length < 10 ? 'Écris au moins quelques mots (10 caractères).' : '',
}))
const formValide = computed(() => !erreurs.value.nom && !erreurs.value.email && !erreurs.value.message)

async function envoyer() {
  Object.keys(touche).forEach((k) => (touche[k] = true))
  if (!formValide.value) {
    const premier = ['nom', 'email', 'message'].find((k) => erreurs.value[k])
    document.getElementById(`f-${premier}`)?.focus()
    return
  }

  // 1) Formspree si un ID est renseigné dans src/data/portfolio.js
  if (profil.formspreeId) {
    etat.value = 'envoi'
    try {
      const r = await fetch(`https://formspree.io/f/${profil.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Portfolio : nouveau message de ${form.nom.trim()}` }),
      })
      if (!r.ok) throw new Error()
      etat.value = 'ok'
      retour.value = `Merci ${form.nom.trim()}, ton message est bien parti. Je te réponds sous 48 h.`
      Object.assign(form, { nom: '', email: '', message: '' })
      Object.keys(touche).forEach((k) => (touche[k] = false))
    } catch {
      etat.value = 'erreur'
      retour.value = `L'envoi n'a pas abouti. Réessaie, ou écris-moi directement à ${profil.email}.`
    }
    return
  }

  // 2) Sinon : ouvre le client mail du visiteur
  const sujet = `Projet : message de ${form.nom.trim()}`
  const corps = `${form.message.trim()}\n\n${form.nom.trim()}\n${form.email.trim()}`
  window.location.href = `mailto:${profil.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`
  etat.value = 'ok'
  retour.value = `Ton client mail devrait s'ouvrir avec le message pré-rempli. Sinon, écris-moi à ${profil.email}.`
}
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-titre">
    <div class="container">
      <div v-reveal class="contact__box">
        <div class="contact__text">
          <h2 id="contact-titre">{{ contact.titre }}</h2>
          <p>{{ contact.texte }}</p>
          <ul class="contact__links" role="list">
            <li class="contact__mail">
              <a :href="`mailto:${profil.email}`">{{ profil.email }}</a>
              <button type="button" class="copy-btn" @click="copier(profil.email, 'Email copié')">Copier</button>
            </li>
            <li class="contact__mail">
              <a :href="`tel:${profil.telephone.tel}`">{{ profil.telephone.label }}</a>
              <a class="copy-btn" :href="profil.telephone.whatsapp" target="_blank" rel="noopener">WhatsApp</a>
            </li>
            <li><a :href="profil.linkedin.url" target="_blank" rel="noopener">{{ profil.linkedin.label }}</a></li>
            <li><a :href="profil.github.url" target="_blank" rel="noopener">{{ profil.github.label }}</a></li>
          </ul>
        </div>

        <form class="form" novalidate @submit.prevent="envoyer">
          <div class="field" :class="{ 'is-invalid': touche.nom && erreurs.nom, 'is-valid': touche.nom && !erreurs.nom }">
            <label for="f-nom">Nom</label>
            <input id="f-nom" v-model="form.nom" type="text" placeholder="Ton nom" autocomplete="name" :aria-invalid="String(!!(touche.nom && erreurs.nom))" aria-describedby="e-nom" @blur="touche.nom = true">
            <p id="e-nom" class="field__err">{{ touche.nom ? erreurs.nom : '' }}</p>
          </div>
          <div class="field" :class="{ 'is-invalid': touche.email && erreurs.email, 'is-valid': touche.email && !erreurs.email }">
            <label for="f-email">Email</label>
            <input id="f-email" v-model="form.email" type="email" placeholder="toi@exemple.com" autocomplete="email" :aria-invalid="String(!!(touche.email && erreurs.email))" aria-describedby="e-email" @blur="touche.email = true">
            <p id="e-email" class="field__err">{{ touche.email ? erreurs.email : '' }}</p>
          </div>
          <div class="field" :class="{ 'is-invalid': touche.message && erreurs.message, 'is-valid': touche.message && !erreurs.message }">
            <div class="field__row">
              <label for="f-message">Message</label>
              <span class="field__count" :class="{ 'is-high': form.message.length > MAX * 0.9 }">{{ form.message.length }} / {{ MAX }}</span>
            </div>
            <textarea id="f-message" v-model="form.message" :maxlength="MAX" placeholder="Parle-moi de ton projet" :aria-invalid="String(!!(touche.message && erreurs.message))" aria-describedby="e-message" @blur="touche.message = true"></textarea>
            <p id="e-message" class="field__err">{{ touche.message ? erreurs.message : '' }}</p>
          </div>
          <button class="btn btn--corail btn--block" type="submit" :disabled="etat === 'envoi'">
            {{ etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer le message' }}
          </button>
          <p class="form__status" :class="{ 'is-error': etat === 'erreur' }" role="status" aria-live="polite">{{ retour }}</p>
        </form>
      </div>
    </div>
  </section>
</template>
