<script setup>
import { toast } from '../composables/useUi.js'
</script>

<template>
  <div class="toast-zone" role="status" aria-live="polite">
    <Transition name="toast">
      <p v-if="toast.visible" class="toast">{{ toast.texte }}</p>
    </Transition>
  </div>
</template>
