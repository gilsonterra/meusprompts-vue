<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useQuery } from '@tanstack/vue-query'
import { useSupabase } from '@/composables/useSupabase'
import { useSEO } from '@/composables/useSEO'
import SearchHero from '@/components/search/SearchHero.vue'
import SearchUsersBar from '@/components/search/SearchUsersBar.vue'
import Avatar from '@/components/ui/Avatar.vue'
import AvatarImage from '@/components/ui/AvatarImage.vue'
import AvatarFallback from '@/components/ui/AvatarFallback.vue'
import Badge from '@/components/ui/Badge.vue'
import Skeleton from '@/components/ui/Skeleton.vue'
import { FileText, Heart, Copy } from 'lucide-vue-next'

interface UserWithStats {
  id: string
  name: string
  email: string
  avatar: string | null
  description: string | null
  created_at: string
  stats: {
    totalPrompts: number
    totalLikes: number
    totalCopies: number
  }
}

const route = useRoute()
const supabase = useSupabase()
const searchQuery = computed(() => (route.query.q as string) || '')

useSEO({
  title: searchQuery.value
    ? `Buscar usuários: ${searchQuery.value}`
    : 'Buscar usuários',
  description: 'Encontre criadores de prompts incríveis'
})

const fetchUsersWithStats = async (query: string): Promise<UserWithStats[]> => {
  const sanitizedQuery = query.replace(/,/g, '').trim()

  let builder = supabase
    .from('users')
    .select('id, name, email, avatar, description, created_at')
    .order('created_at', { ascending: false })
    .limit(24)

  if (sanitizedQuery) {
    const searchTerm = `%${sanitizedQuery}%`
    builder = builder.or(`name.ilike.${searchTerm},email.ilike.${searchTerm}`)
  }

  const { data, error } = await builder

  if (error || !data) {
    console.error('Error fetching users:', error)
    return []
  }

  // Buscar estatísticas para cada usuário
  const usersWithStats = await Promise.all(
    data.map(async (user) => {
      // Total de prompts publicados
      const { count: totalPrompts } = await supabase
        .from('prompts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('status', 'publish')
        .is('deleted_at', null)

      // Para likes e copies, vamos usar valores mock até implementar as tabelas analytics
      const stats = {
        totalPrompts: totalPrompts || 0,
        totalLikes: 0,
        totalCopies: 0
      }

      return {
        ...user,
        stats
      }
    })
  )

  return usersWithStats
}

const { data: users, isLoading } = useQuery({
  queryKey: ['users-search', searchQuery],
  queryFn: () => fetchUsersWithStats(searchQuery.value)
})

const userCount = computed(() => users.value?.length || 0)
</script>

<template>
  <div class="container mx-auto max-w-6xl px-4 py-6 sm:py-8">
    <div class="space-y-3 sm:space-y-4">
      <SearchHero
        eyebrow="Criadores"
        title="Encontre especialistas em prompts"
        description="Busque pelos melhores criadores usando nome ou email e explore seus resultados públicos."
      />

      <SearchUsersBar :initial-query="searchQuery" />

      <div class="text-xs sm:text-sm text-muted-foreground">
        <span v-if="searchQuery">
          Resultados para
          <span class="font-medium text-foreground">&ldquo;{{ searchQuery }}&rdquo;</span>
          ({{ userCount }} criador{{ userCount === 1 ? '' : 'es' }})
        </span>
        <span v-else>Digite um nome ou email para filtrar criadores.</span>
      </div>
    </div>

    <div v-if="isLoading" class="mt-6 sm:mt-8 md:mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
      <Skeleton v-for="i in 6" :key="i" class="h-40 sm:h-48" />
    </div>

    <div
      v-else-if="searchQuery && userCount === 0"
      class="mt-6 sm:mt-8 md:mt-10 rounded-2xl sm:rounded-3xl border-2 border-dashed border-border/70 p-8 sm:p-12 text-center"
    >
      <p class="text-base sm:text-lg font-semibold">Nenhum criador encontrado</p>
      <p class="text-sm sm:text-base text-muted-foreground">
        Verifique a ortografia ou tente outro termo (nome ou email).
      </p>
    </div>

    <div v-else class="mt-6 sm:mt-8 md:mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
      <RouterLink
        v-for="user in users"
        :key="user.id"
        :to="`/user/${user.id}`"
        class="group relative flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-3xl md:rounded-[28px] border border-border/60 bg-gradient-to-b from-background via-background/95 to-background/80 p-4 sm:p-5 md:p-6 shadow-lg shadow-primary/5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-primary/30"
      >
        <div class="flex items-start gap-3 sm:gap-4">
          <Avatar class="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 border-2 border-primary/30 flex-shrink-0">
            <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
            <AvatarFallback class="text-base sm:text-lg md:text-xl">
              {{ user.name.charAt(0).toUpperCase() }}
            </AvatarFallback>
          </Avatar>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <p class="text-base sm:text-lg font-semibold leading-tight truncate">{{ user.name }}</p>
              <Badge variant="outline" class="rounded-full border-primary/40 text-primary text-xs">
                Criador
              </Badge>
            </div>
            <p class="text-xs sm:text-sm text-muted-foreground truncate">{{ user.email }}</p>
            <p
              v-if="user.description"
              class="mt-2 sm:mt-3 line-clamp-2 text-xs sm:text-sm text-muted-foreground/90"
            >
              {{ user.description }}
            </p>
          </div>
        </div>

        <div
          class="mt-4 sm:mt-5 md:mt-6 grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 rounded-xl sm:rounded-2xl border border-border/60 bg-background/60 p-3 sm:p-4 text-center text-xs sm:text-sm text-muted-foreground"
        >
          <div>
            <div
              class="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base font-semibold text-foreground"
            >
              <FileText class="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
              <span>{{ user.stats.totalPrompts }}</span>
            </div>
            <p class="text-xs">Prompts</p>
          </div>
          <div>
            <div
              class="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base font-semibold text-foreground"
            >
              <Heart class="h-3 w-3 sm:h-4 sm:w-4 text-red-500" />
              <span>{{ user.stats.totalLikes }}</span>
            </div>
            <p class="text-xs">Curtidas</p>
          </div>
          <div>
            <div
              class="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base font-semibold text-foreground"
            >
              <Copy class="h-3 w-3 sm:h-4 sm:w-4 text-blue-500" />
              <span>{{ user.stats.totalCopies }}</span>
            </div>
            <p class="text-xs">Cópias</p>
          </div>
        </div>
      </RouterLink>
    </div>
  </div>
</template>
