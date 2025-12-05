<script setup lang="ts">
import { computed } from 'vue'
import { useQuery } from '@tanstack/vue-query'
import { useAuth } from '@/composables/useAuth'
import { useSupabase } from '@/composables/useSupabase'
import { useSEO } from '@/composables/useSEO'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardContent from '@/components/ui/CardContent.vue'
import Button from '@/components/ui/Button.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import { FileText, Eye, Copy, Plus } from 'lucide-vue-next'

defineOptions({
  meta: {
    requiresAuth: true
  }
})

useSEO({
  title: 'Dashboard',
  description: 'Gerencie seus prompts e veja estatísticas'
})

const { user, signOut } = useAuth()
const supabase = useSupabase()

const { data: stats, isLoading } = useQuery({
  queryKey: ['dashboard-stats', user.value?.id],
  queryFn: async () => {
    if (!user.value?.id) return null

    const { data, error } = await supabase
      .from('prompts')
      .select('id, status')
      .eq('user_id', user.value.id)

    if (error) throw error

    const published = data?.filter(p => p.status === 'publish').length || 0
    const drafts = data?.filter(p => p.status === 'draft').length || 0
    const total = data?.length || 0

    return { published, drafts, total, views: 0, copies: 0 }
  },
  enabled: computed(() => !!user.value?.id)
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <div class="container mx-auto py-8 px-4">
      <div class="mb-8">
        <h1 class="text-4xl font-bold">Dashboard</h1>
        <p class="mt-2 text-muted-foreground">
          Bem-vindo de volta, {{ user?.email }}
        </p>
      </div>

      <div v-if="isLoading" class="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Skeleton v-for="i in 4" :key="i" class="h-32" />
      </div>

      <div v-else-if="stats" class="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Total de Prompts</p>
                <p class="text-3xl font-bold">{{ stats.total }}</p>
              </div>
              <FileText class="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Publicados</p>
                <p class="text-3xl font-bold">{{ stats.published }}</p>
              </div>
              <FileText class="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Visualizações</p>
                <p class="text-3xl font-bold">{{ stats.views }}</p>
              </div>
              <Eye class="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent class="pt-6">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-muted-foreground">Cópias</p>
                <p class="text-3xl font-bold">{{ stats.copies }}</p>
              </div>
              <Copy class="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <h2 class="text-xl font-semibold">Meus Prompts</h2>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-foreground mb-4">
              Gerencie todos os seus prompts criados
            </p>
            <RouterLink to="/dashboard/prompts">
              <Button variant="outline" class="w-full">
                Ver Prompts
              </Button>
            </RouterLink>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 class="text-xl font-semibold">Criar Novo</h2>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-foreground mb-4">
              Compartilhe um novo prompt com a comunidade
            </p>
            <RouterLink to="/dashboard/prompts/new">
              <Button class="w-full">
                <Plus class="mr-2 h-4 w-4" />
                Novo Prompt
              </Button>
            </RouterLink>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 class="text-xl font-semibold">Explorar</h2>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-foreground mb-4">
              Descubra prompts criados pela comunidade
            </p>
            <RouterLink to="/search">
              <Button variant="outline" class="w-full">
                Explorar Prompts
              </Button>
            </RouterLink>
          </CardContent>
        </Card>
      </div>

      <div class="mt-8 flex justify-end">
        <Button @click="signOut" variant="outline">
          Sair
        </Button>
      </div>
    </div>
  </div>
</template>
