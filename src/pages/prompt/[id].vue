<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { useSupabase } from '@/composables/useSupabase'
import { useAuth } from '@/composables/useAuth'
import { useSEO } from '@/composables/useSEO'
import PromptDetail from '@/components/prompts/PromptDetail.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import type { Prompt } from '@/lib/types'

const route = useRoute()
const supabase = useSupabase()
const { user } = useAuth()

const promptId = route.params.id as string

const fetchPrompt = async () => {
  const { data, error } = await supabase
    .from('prompts')
    .select(
      `
      *,
      user:user_id(id, name, email, avatar)
    `
    )
    .eq('id', promptId)
    .eq('status', 'publish')
    .single()

  if (error) throw error
  return data as Prompt
}

const fetchAnalytics = async () => {
  const { data, error } = await supabase
    .from('prompt_analytics')
    .select('views, copies, likes')
    .eq('prompt_id', promptId)
    .single()

  if (error) {
    // Return default if no analytics yet
    return { views: 0, copies: 0, likes: 0, userHasLiked: false }
  }

  // Check if user has liked
  let userHasLiked = false
  if (user.value) {
    const { data: likeData } = await supabase
      .from('prompt_likes')
      .select('id')
      .eq('prompt_id', promptId)
      .eq('user_id', user.value.id)
      .single()

    userHasLiked = !!likeData
  }

  return { ...data, userHasLiked }
}

const { data: prompt, isLoading: isLoadingPrompt } = useQuery({
  queryKey: ['prompt', promptId],
  queryFn: fetchPrompt
})

const { data: analytics } = useQuery({
  queryKey: ['prompt-analytics', promptId],
  queryFn: fetchAnalytics
})

// Update SEO when prompt loads
onMounted(() => {
  if (prompt.value) {
    useSEO({
      title: prompt.value.title,
      description: prompt.value.text.slice(0, 160)
    })
  }
})
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <div v-if="isLoadingPrompt" class="space-y-6">
        <Skeleton class="h-12 w-3/4" />
        <Skeleton class="h-64 w-full" />
      </div>

      <div v-else-if="!prompt" class="text-center py-12">
        <h1 class="text-2xl font-bold mb-4">Prompt não encontrado</h1>
        <p class="text-muted-foreground">
          O prompt que você está procurando não existe ou foi removido.
        </p>
        <RouterLink
          to="/search"
          class="inline-block mt-6 text-primary hover:underline"
        >
          Explorar outros prompts
        </RouterLink>
      </div>

      <PromptDetail
        v-else
        :prompt="prompt"
        :current-user-id="user?.id"
        :initial-analytics="analytics"
      />
    </div>
  </div>
</template>
