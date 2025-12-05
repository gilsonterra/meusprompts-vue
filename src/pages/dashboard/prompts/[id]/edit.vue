<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { useSupabase } from '@/composables/useSupabase'
import { useAuth } from '@/composables/useAuth'
import { useSEO } from '@/composables/useSEO'
import PromptForm from '@/components/prompts/PromptForm.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import Card from '@/components/ui/Card.vue'
import CardContent from '@/components/ui/CardContent.vue'
import type { Prompt, NewPrompt } from '@/lib/types'

defineOptions({
  meta: {
    requiresAuth: true
  }
})

useSEO({
  title: 'Editar Prompt',
  description: 'Edite seu prompt'
})

const route = useRoute()
const router = useRouter()
const supabase = useSupabase()
const queryClient = useQueryClient()
const { user } = useAuth()

const promptId = computed(() => route.params.id as string)

const { data: prompt, isLoading } = useQuery({
  queryKey: ['prompt', promptId.value],
  queryFn: async () => {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .eq('id', promptId.value)
      .single()

    if (error) throw error

    // Check if user owns this prompt
    if (data.user_id !== user.value?.id) {
      router.push('/dashboard/prompts')
      throw new Error('Unauthorized')
    }

    return data as Prompt
  }
})

const updatePrompt = useMutation({
  mutationFn: async (updates: Partial<NewPrompt>) => {
    const { data, error } = await supabase
      .from('prompts')
      .update(updates)
      .eq('id', promptId.value)
      .select()
      .single()

    if (error) throw error
    return data
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['prompt', promptId.value] })
    queryClient.invalidateQueries({ queryKey: ['my-prompts'] })
    router.push('/dashboard/prompts')
  }
})

const handleSave = (promptData: Omit<NewPrompt, 'user_id'>) => {
  updatePrompt.mutate(promptData)
}
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="mb-8">
      <h1 class="text-4xl font-bold">Editar Prompt</h1>
      <p class="mt-2 text-muted-foreground">
        Atualize as informações do seu prompt
      </p>
    </div>

    <div v-if="isLoading" class="max-w-3xl mx-auto">
      <Card>
        <CardContent class="pt-6">
          <div class="space-y-4">
            <Skeleton class="h-10 w-full" />
            <Skeleton class="h-32 w-full" />
            <Skeleton class="h-10 w-full" />
          </div>
        </CardContent>
      </Card>
    </div>

    <PromptForm
      v-else-if="prompt"
      :initial-data="prompt"
      :is-loading="updatePrompt.isPending.value"
      @save="handleSave"
    />
  </div>
</template>
