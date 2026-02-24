<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

// Crear un objeto de error con valores por defecto
const defaultError = {
  statusCode: 500,
  statusMessage: 'Error',
  message: 'Ha ocurrido un error'
}

const errorToShow = computed(() => {
  return {
    ...defaultError,
    ...(props.error || {})
  }
})
</script>

<template>
  <UError 
    :error="errorToShow" 
    :clear="{
      size: 'xl',
      icon: 'i-lucide-arrow-left',
      class: 'rounded-full'
    }"
    :ui="{
      statusCode: 'text-9xl font-thin'
    }"
  />
</template>
