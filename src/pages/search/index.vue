<script setup lang="ts">
import { ref } from 'vue'
import { useSEO } from '@/composables/useSEO'
import PromptList from '@/components/prompts/PromptList.vue'
import Input from '@/components/ui/Input.vue'
import { Search } from 'lucide-vue-next'

useSEO({
  title: 'Buscar Prompts',
  description: 'Explore e descubra prompts incríveis criados pela comunidade'
})

const searchQuery = ref('')
const filter = ref<'recent' | 'popular' | 'trending'>('recent')
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8 space-y-4">
      <h1 class="text-4xl font-bold">Explorar Prompts</h1>
      <p class="text-lg text-muted-foreground">
        Descubra prompts incríveis criados pela comunidade
      </p>

      <div class="relative max-w-xl">
        <Search class="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
        <Input
          v-model="searchQuery"
          placeholder="Buscar por título, conteúdo ou tags..."
          class="pl-10"
        />
      </div>

      <div class="flex gap-2">
        <button
          @click="filter = 'recent'"
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium transition',
            filter === 'recent'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          ]"
        >
          Recentes
        </button>
        <button
          @click="filter = 'popular'"
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium transition',
            filter === 'popular'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          ]"
        >
          Populares
        </button>
        <button
          @click="filter = 'trending'"
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium transition',
            filter === 'trending'
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
          ]"
        >
          Em Alta
        </button>
      </div>
    </div>

    <PromptList :filter="filter" />
  </div>
</template>
