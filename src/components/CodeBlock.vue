<!-- Bloc de code avec coloration Python minimaliste et bouton Copier -->
<script setup>
import { computed } from 'vue'
import { copier } from '../composables/useUi.js'

const props = defineProps({ code: { type: String, required: true }, fichier: String })

const echapper = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const html = computed(() =>
  props.code
    .split('\n')
    .map((ligne) => {
      const i = ligne.indexOf('#')
      const code = i >= 0 ? ligne.slice(0, i) : ligne
      const com = i >= 0 ? `<span class="tok-c">${echapper(ligne.slice(i))}</span>` : ''
      const c = echapper(code)
        .replace(/("[^"]*")/g, '<span class="tok-s">$1</span>')
        .replace(/\b(or|and|not|return|def|import|from|if|else)\b/g, '<span class="tok-k">$1</span>')
        .replace(/\.(\w+)\(/g, '.<span class="tok-f">$1</span>(')
        .replace(/\b(\d+)\b/g, '<span class="tok-n">$1</span>')
      return c + com
    })
    .join('\n'),
)
</script>

<template>
  <figure class="code" :aria-label="`Extrait de code : ${fichier}`">
    <div class="code__bar">
      <span class="code__dots" aria-hidden="true"><span></span><span></span><span></span></span>
      <span>{{ fichier }}</span>
      <button type="button" class="code__copy" @click="copier(code, 'Code copié')">Copier</button>
    </div>
    <pre><code v-html="html"></code></pre>
  </figure>
</template>
