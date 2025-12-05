<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { useSupabase } from '@/composables/useSupabase'
import { useSEO } from '@/composables/useSEO'
import Avatar from '@/components/ui/Avatar.vue'
import AvatarImage from '@/components/ui/AvatarImage.vue'
import AvatarFallback from '@/components/ui/AvatarFallback.vue'
import Badge from '@/components/ui/Badge.vue'
import PromptCard from '@/components/prompts/PromptCard.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import type { User, PromptWithAnalytics } from '@/lib/types'

const route = useRoute()
const supabase = useSupabase()

const userId = route.params.id as string

const fetchUser = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data as User
}

const fetchUserPrompts = async () => {
  const { data, error } = await supabase
    .from('prompts')
    .select(
      `
      *,
      user:user_id(id, name, email, avatar),
      analytics:prompt_analytics(views, copies, likes)
    `
    )
    .eq('user_id', userId)
    .eq('status', 'publish')
    .order('created_at', { ascending: false })
    .limit(12)

  if (error) throw error

  // Transform analytics
  return (data || []).map((prompt) => ({
    ...prompt,
    analytics: prompt.analytics?.[0] || { views: 0, copies: 0, likes: 0 }
  })) as PromptWithAnalytics[]
}

const { data: user, isLoading: isLoadingUser } = useQuery({
  queryKey: ['user', userId],
  queryFn: fetchUser
})

const { data: prompts, isLoading: isLoadingPrompts } = useQuery({
  queryKey: ['user-prompts', userId],
  queryFn: fetchUserPrompts
})

const totalPrompts = computed(() => prompts.value?.length || 0)

const totalViews = computed(() =>
  prompts.value?.reduce((sum, p) => sum + (p.analytics?.views || 0), 0) || 0
)

const totalCopies = computed(() =>
  prompts.value?.reduce((sum, p) => sum + (p.analytics?.copies || 0), 0) || 0
)

// Update SEO when user loads
useSEO({
  title: user.value ? `${user.value.name} - Perfil` : 'Perfil de Usuário',
  description: user.value
    ? `Veja os prompts criados por ${user.value.name}`
    : 'Perfil de usuário'
})
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-6xl mx-auto">
      <!-- Loading State -->
      <div v-if="isLoadingUser" class="space-y-8">
        <div class="flex items-center gap-6">
          <Skeleton class="h-24 w-24 rounded-full" />
          <div class="space-y-2">
            <Skeleton class="h-8 w-48" />
            <Skeleton class="h-4 w-64" />
          </div>
        </div>
      </div>

      <!-- User Not Found -->
      <div v-else-if="!user" class="text-center py-12">
        <h1 class="text-2xl font-bold mb-4">Usuário não encontrado</h1>
        <p class="text-muted-foreground">
          O usuário que você está procurando não existe.
        </p>
      </div>

      <!-- User Profile -->
      <template v-else>
        <!-- Header -->
        <div class="mb-8 space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Avatar class="h-24 w-24">
              <AvatarImage
                v-if="user.avatar"
                :src="user.avatar"
                :alt="user.name"
              />
              <AvatarFallback class="text-3xl">
                {{ user.name.charAt(0).toUpperCase() }}
              </AvatarFallback>
            </Avatar>

            <div class="space-y-2">
              <h1 class="text-4xl font-bold">{{ user.name }}</h1>
              <p class="text-muted-foreground">{{ user.email }}</p>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-4 max-w-2xl">
            <div
              class="rounded-2xl border border-border/60 bg-card/60 px-6 py-4 text-center"
            >
              <p class="text-3xl font-semibold">{{ totalPrompts }}</p>
              <p class="text-sm text-muted-foreground">Prompts</p>
            </div>
            <div
              class="rounded-2xl border border-border/60 bg-card/60 px-6 py-4 text-center"
            >
              <p class="text-3xl font-semibold">{{ totalViews }}</p>
              <p class="text-sm text-muted-foreground">Visualizações</p>
            </div>
            <div
              class="rounded-2xl border border-border/60 bg-card/60 px-6 py-4 text-center"
            >
              <p class="text-3xl font-semibold">{{ totalCopies }}</p>
              <p class="text-sm text-muted-foreground">Cópias</p>
            </div>
          </div>
        </div>

        <!-- User Prompts -->
        <div>
          <h2 class="text-2xl font-bold mb-6">Prompts Publicados</h2>

          <div v-if="isLoadingPrompts" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton v-for="i in 6" :key="i" class="h-64" />
          </div>

          <div
            v-else-if="!prompts || prompts.length === 0"
            class="text-center py-12 border-2 border-dashed rounded-lg"
          >
            <p class="text-muted-foreground">
              Este usuário ainda não publicou prompts.
            </p>
          </div>

          <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <PromptCard
              v-for="prompt in prompts"
              :key="prompt.id"
              :prompt="prompt"
              :show-author="false"
            />
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
