<script setup lang="ts">
import { computed } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { useSupabase } from '@/composables/useSupabase'
import { useAuth } from '@/composables/useAuth'
import { useSEO } from '@/composables/useSEO'
import PromptCard from '@/components/prompts/PromptCard.vue'
import Button from '@/components/ui/Button.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import { Plus } from 'lucide-vue-next'
import type { PromptWithAnalytics } from '@/lib/types'

defineOptions({
  meta: {
    requiresAuth: true
  }
})

useSEO({
  title: 'Meus Prompts',
  description: 'Gerencie seus prompts criados'
})

const supabase = useSupabase()
const queryClient = useQueryClient()
const { user } = useAuth()

const { data: prompts, isLoading } = useQuery({
  queryKey: ['my-prompts', user.value?.id],
  queryFn: async () => {
    if (!user.value?.id) return []

    const { data, error } = await supabase
      .from('prompts')
      .select(`
        *,
        users(id, name, avatar, email, description)
      `)
      .eq('user_id', user.value.id)
      .order('created_at', { ascending: false })

    if (error) throw error

    return (data || []).map((prompt: any) => ({
      ...prompt,
      user: prompt.users || {
        id: user.value?.id || '',
        name: user.value?.email || 'Usuário',
        avatar: null,
        email: user.value?.email || '',
        description: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      analytics: { views: 0, copies: 0, likes: 0 }
    })) as PromptWithAnalytics[]
  },
  enabled: computed(() => !!user.value?.id)
})

const publishedPrompts = computed(() =>
  prompts.value?.filter(p => p.status === 'publish') || []
)

const draftPrompts = computed(() =>
  prompts.value?.filter(p => p.status === 'draft') || []
)

const deletePrompt = useMutation({
  mutationFn: async (promptId: string) => {
    const { error } = await supabase
      .from('prompts')
      .delete()
      .eq('id', promptId)

    if (error) throw error
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['my-prompts'] })
  }
})

const handleDelete = (promptId: string) => {
  if (confirm('Tem certeza que deseja excluir este prompt?')) {
    deletePrompt.mutate(promptId)
  }
}
</script>

<template>
  <div class="container mx-auto px-4 py-6 sm:py-8">
    <div class="mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold">Meus Prompts</h1>
        <p class="mt-1 sm:mt-2 text-sm sm:text-base text-muted-foreground">
          Gerencie todos os seus prompts criados
        </p>
      </div>
      <RouterLink to="/dashboard/prompts/new">
        <Button class="w-full sm:w-auto">
          <Plus class="mr-2 h-4 w-4" />
          Novo Prompt
        </Button>
      </RouterLink>
    </div>

    <div v-if="isLoading" class="space-y-6 sm:space-y-8">
      <div class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Skeleton v-for="i in 3" :key="i" class="h-56 sm:h-64" />
      </div>
    </div>

    <div v-else class="space-y-8 sm:space-y-10 md:space-y-12">
      <section>
        <h2 class="mb-4 sm:mb-6 text-xl sm:text-2xl font-semibold">
          Publicados
          <span class="ml-2 text-sm sm:text-base text-muted-foreground">
            ({{ publishedPrompts.length }})
          </span>
        </h2>

        <div
          v-if="publishedPrompts.length === 0"
          class="rounded-lg border-2 border-dashed py-8 sm:py-12 text-center"
        >
          <p class="text-sm sm:text-base text-muted-foreground">
            Você ainda não publicou nenhum prompt
          </p>
        </div>

        <div v-else class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <PromptCard
            v-for="prompt in publishedPrompts"
            :key="prompt.id"
            :prompt="prompt"
            :show-author="false"
            :show-actions="true"
            @delete="handleDelete"
          />
        </div>
      </section>

      <section>
        <h2 class="mb-4 sm:mb-6 text-xl sm:text-2xl font-semibold">
          Rascunhos
          <span class="ml-2 text-sm sm:text-base text-muted-foreground">
            ({{ draftPrompts.length }})
          </span>
        </h2>

        <div
          v-if="draftPrompts.length === 0"
          class="rounded-lg border-2 border-dashed py-8 sm:py-12 text-center"
        >
          <p class="text-sm sm:text-base text-muted-foreground">
            Você não tem rascunhos salvos
          </p>
        </div>

        <div v-else class="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <PromptCard
            v-for="prompt in draftPrompts"
            :key="prompt.id"
            :prompt="prompt"
            :show-author="false"
            :show-actions="true"
            @delete="handleDelete"
          />
        </div>
      </section>
    </div>
  </div>
</template>
