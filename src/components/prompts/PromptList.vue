<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useInfiniteQuery } from '@tanstack/vue-query'
import { useSupabase } from '@/composables/useSupabase'
import PromptCard from './PromptCard.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import type { PromptWithAnalytics } from '@/lib/types'

interface PromptListProps {
  filter?: 'recent' | 'popular' | 'trending'
}

const props = withDefaults(defineProps<PromptListProps>(), {
  filter: 'recent'
})

const supabase = useSupabase()
const observerTarget = ref<HTMLDivElement | null>(null)

const ITEMS_PER_PAGE = 12

const fetchPrompts = async ({ pageParam = 0 }) => {
  const from = pageParam * ITEMS_PER_PAGE
  const to = from + ITEMS_PER_PAGE - 1

  let query = supabase
    .from('prompts')
    .select(
      `
      *,
      users(id, name, avatar, email, description)
    `
    )
    .eq('status', 'publish')
    .range(from, to)

  // Apply filter
  if (props.filter === 'recent') {
    query = query.order('created_at', { ascending: false })
  } else if (props.filter === 'popular') {
    query = query.order('created_at', { ascending: false }) // TODO: order by analytics
  } else if (props.filter === 'trending') {
    query = query.order('created_at', { ascending: false }) // TODO: order by recent analytics
  }

  const { data, error } = await query

  if (error) throw error

  // Transform data to match expected types
  const transformedData = (data || []).map((prompt: any) => ({
    ...prompt,
    user: prompt.users || { id: '', name: 'Usuário Desconhecido', avatar: null, email: '', description: null, created_at: '', updated_at: '' },
    analytics: { views: 0, copies: 0, likes: 0 }
  }))

  return transformedData as PromptWithAnalytics[]
}

const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
  isLoading
} = useInfiniteQuery({
  queryKey: ['prompts', props.filter],
  queryFn: fetchPrompts,
  getNextPageParam: (lastPage, pages) => {
    return lastPage.length === ITEMS_PER_PAGE ? pages.length : undefined
  },
  initialPageParam: 0
})

// Intersection Observer for infinite scroll
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && hasNextPage.value && !isFetchingNextPage.value) {
        fetchNextPage()
      }
    },
    { threshold: 0.5 }
  )

  if (observerTarget.value) {
    observer.observe(observerTarget.value)
  }

  onUnmounted(() => {
    if (observerTarget.value) {
      observer.unobserve(observerTarget.value)
    }
  })
})

const prompts = computed(() => data.value?.pages.flat() || [])
</script>

<template>
  <div class="space-y-6">
    <div v-if="isLoading" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Skeleton v-for="i in 6" :key="i" class="h-64" />
    </div>

    <div
      v-else-if="prompts.length === 0"
      class="text-center py-12 border-2 border-dashed rounded-lg"
    >
      <p class="text-muted-foreground">Nenhum prompt encontrado</p>
    </div>

    <template v-else>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PromptCard v-for="prompt in prompts" :key="prompt.id" :prompt="prompt" />
      </div>

      <!-- Infinite scroll trigger -->
      <div ref="observerTarget" class="h-10">
        <div v-if="isFetchingNextPage" class="text-center">
          <p class="text-sm text-muted-foreground">Carregando mais prompts...</p>
        </div>
      </div>
    </template>
  </div>
</template>
