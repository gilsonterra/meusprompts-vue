<script setup lang="ts">
import { useSEO } from '@/composables/useSEO'
import PromptForm from '@/components/prompts/PromptForm.vue'

defineOptions({
  meta: {
    requiresAuth: true
  }
})

useSEO({
  title: 'Criar Novo Prompt',
  description: 'Crie um novo prompt para compartilhar com a comunidade'
})
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-3xl mx-auto">
      <div class="mb-8">
        <h1 class="text-4xl font-bold mb-2">Criar Novo Prompt</h1>
        <p class="text-muted-foreground">
          Compartilhe seu prompt com a comunidade
        </p>
      </div>

      <PromptForm mode="create" />
    </div>
  </div>
</template>
