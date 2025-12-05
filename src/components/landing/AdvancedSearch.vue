<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Input from '@/components/ui/Input.vue'
import Button from '@/components/ui/Button.vue'
import Tabs from '@/components/ui/Tabs.vue'
import TabsList from '@/components/ui/TabsList.vue'
import TabsTrigger from '@/components/ui/TabsTrigger.vue'
import TabsContent from '@/components/ui/TabsContent.vue'
import { Search, FileText, User } from 'lucide-vue-next'

const router = useRouter()
const promptQuery = ref('')
const userQuery = ref('')

const handlePromptSearch = (e: Event) => {
  e.preventDefault()
  if (promptQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(promptQuery.value.trim())}`)
  }
}

const handleUserSearch = (e: Event) => {
  e.preventDefault()
  if (userQuery.value.trim()) {
    router.push(`/search/users?q=${encodeURIComponent(userQuery.value.trim())}`)
  }
}

const handleChipClick = (chip: string) => {
  promptQuery.value = chip
  router.push(`/search?q=${encodeURIComponent(chip)}`)
}

const promptChips = ['UX Writing', 'Finanças', 'Conteúdo em Português', 'Pitch Deck']
</script>

<template>
  <section class="relative py-12 sm:py-16 md:py-24">
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(var(--primary-rgb),0.15),transparent_50%)]" />
    <div class="container relative mx-auto px-4">
      <div class="mx-auto max-w-5xl rounded-2xl sm:rounded-3xl md:rounded-[32px] border border-border/50 bg-card/70 p-6 sm:p-8 md:p-10 shadow-2xl shadow-primary/10 backdrop-blur">
        <div class="mb-8 sm:mb-10 md:mb-12 flex flex-col gap-3 sm:gap-4 text-center">
          <p class="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">
            Pesquisa inteligente
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            Filtre por contextos, entregáveis ou especialistas em segundos.
          </h2>
          <p class="text-base sm:text-lg text-muted-foreground">
            Combine filtros por área, idioma e criador para encontrar a melhor referência.
          </p>
        </div>

        <Tabs default-value="prompts" class="w-full">
          <TabsList class="grid w-full grid-cols-2 rounded-2xl bg-muted/50 p-1">
            <TabsTrigger value="prompts" class="rounded-xl data-[state=active]:bg-background">
              <FileText class="mr-2 h-4 w-4" />
              Prompts
            </TabsTrigger>
            <TabsTrigger value="users" class="rounded-xl data-[state=active]:bg-background">
              <User class="mr-2 h-4 w-4" />
              Criadores
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prompts" class="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
            <form @submit="handlePromptSearch" class="relative">
              <Search class="absolute left-3 sm:left-4 top-1/2 h-4 sm:h-5 w-4 sm:w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                v-model="promptQuery"
                type="text"
                placeholder="Ex.: Ideias para onboarding..."
                class="h-14 sm:h-16 rounded-xl sm:rounded-2xl border-border/70 bg-background/90 pl-10 sm:pl-12 pr-28 sm:pr-36 text-sm sm:text-base"
              />
              <Button
                type="submit"
                size="lg"
                class="absolute right-2 sm:right-3 top-1/2 h-10 sm:h-12 -translate-y-1/2 rounded-lg sm:rounded-xl px-4 sm:px-6 text-sm sm:text-base font-semibold"
              >
                Buscar
              </Button>
            </form>
            <div class="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm">
              <button
                v-for="chip in promptChips"
                :key="chip"
                type="button"
                @click="handleChipClick(chip)"
                class="rounded-full border border-border/50 px-3 sm:px-4 py-1 sm:py-1.5 text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
              >
                {{ chip }}
              </button>
            </div>
          </TabsContent>

          <TabsContent value="users" class="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
            <form @submit="handleUserSearch" class="relative">
              <User class="absolute left-3 sm:left-4 top-1/2 h-4 sm:h-5 w-4 sm:w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                v-model="userQuery"
                type="text"
                placeholder="Busque por especialista..."
                class="h-14 sm:h-16 rounded-xl sm:rounded-2xl border-border/70 bg-background/90 pl-10 sm:pl-12 pr-28 sm:pr-36 text-sm sm:text-base"
              />
              <Button
                type="submit"
                size="lg"
                class="absolute right-2 sm:right-3 top-1/2 h-10 sm:h-12 -translate-y-1/2 rounded-lg sm:rounded-xl px-4 sm:px-6 text-sm sm:text-base font-semibold"
              >
                Explorar
              </Button>
            </form>
            <p class="text-xs sm:text-sm text-muted-foreground">
              Dica: filtre por @empresa.com para encontrar especialistas internos e parceiros.
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  </section>
</template>
