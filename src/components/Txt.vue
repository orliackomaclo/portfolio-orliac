<!-- Affiche un texte en mettant en évidence les placeholders [ ... ] -->
<script setup>
import { computed } from 'vue'
const props = defineProps({ t: { type: [String, Number], default: '' } })
const morceaux = computed(() =>
  String(props.t).split(/(\[[^\]]+\])/).filter(Boolean).map((m) => ({ m, ph: /^\[.*\]$/.test(m) })),
)
</script>

<template>
  <template v-for="(p, i) in morceaux" :key="i"><span v-if="p.ph" class="ph">{{ p.m }}</span><template v-else>{{ p.m }}</template></template>
</template>
