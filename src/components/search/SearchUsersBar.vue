<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Search, X } from 'lucide-vue-next'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'

interface SearchUsersBarProps {
  initialQuery?: string
}

const props = withDefaults(defineProps<SearchUsersBarProps>(), {
  initialQuery: ''
})

const router = useRouter()
const route = useRoute()
const query = ref(props.initialQuery)

watch(() => props.initialQuery, (newValue) => {
  query.value = newValue
})

const handleSearch = (e: Event) => {
  e.preventDefault()
  const trimmed = query.value.trim()

  if (trimmed.length === 0) {
    router.push('/search/users')
    return
  }

  router.push(`/search/users?q=${encodeURIComponent(trimmed)}`)
}

const handleClear = () => {
  query.value = ''
  router.push('/search/users')
}
</script>

<template>
  <form @submit="handleSearch" class="relative">
    <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    <Input
      v-model="query"
      type="text"
      placeholder="Buscar criadores por nome ou email..."
      class="h-12 rounded-full border-border/70 bg-background/80 pl-10 pr-28"
    />
    <div class="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
      <Button
        v-if="query"
        type="button"
        variant="ghost"
        size="icon"
        class="h-8 w-8 rounded-full"
        @click="handleClear"
      >
        <X class="h-4 w-4" />
        <span class="sr-only">Limpar busca</span>
      </Button>
      <Button type="submit" size="sm" class="h-8 rounded-full px-4">
        Buscar
      </Button>
    </div>
  </form>
</template>
