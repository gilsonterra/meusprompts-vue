<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useSupabase } from '@/composables/useSupabase'
import { User, LogOut, Settings, LayoutDashboard, FileText, ChevronDown } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button.vue'
import Avatar from '@/components/ui/Avatar.vue'
import AvatarImage from '@/components/ui/AvatarImage.vue'
import AvatarFallback from '@/components/ui/AvatarFallback.vue'
import ThemeToggle from '@/components/theme/ThemeToggle.vue'
import type { User as UserType } from '@/lib/types'

interface HeaderProps {
  user?: UserType | null
}

defineProps<HeaderProps>()

const router = useRouter()
const route = useRoute()
const supabase = useSupabase()
const showUserMenu = ref(false)

const navLinks = [
  { href: '/search', label: 'Buscar' },
  { href: '/search/users', label: 'Criadores' }
]

const handleLogout = async () => {
  await supabase.auth.signOut()
  showUserMenu.value = false
  router.push('/')
}

const isActive = (href: string) => {
  return route.path.startsWith(href)
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const closeUserMenu = () => {
  showUserMenu.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
  >
    <div class="container mx-auto px-3 sm:px-4 py-2 sm:py-3">
      <div class="flex items-center justify-between gap-2 sm:gap-4 rounded-full px-2 sm:px-4 py-1.5 sm:py-2">
        <RouterLink
          to="/"
          class="flex items-center gap-2 rounded-full border border-transparent px-3 py-1 transition hover:border-primary/40"
        >
          <span
            class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-sm font-semibold text-white shadow-lg shadow-primary/30"
          >
            MP
          </span>
          <span
            class="hidden text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground/80 sm:inline"
          >
            Meus Prompts
          </span>
        </RouterLink>

        <nav class="hidden items-center gap-1 md:flex">
          <RouterLink
            v-for="link in navLinks"
            :key="link.href"
            :to="link.href"
            :class="
              cn(
                'rounded-full px-3 py-1 text-sm font-medium text-muted-foreground transition hover:bg-muted/60 hover:text-foreground',
                isActive(link.href) && 'bg-muted/60 text-foreground'
              )
            "
          >
            {{ link.label }}
          </RouterLink>
          <RouterLink
            v-if="user"
            to="/dashboard"
            :class="
              cn(
                'rounded-full px-3 py-1 text-sm font-medium text-muted-foreground transition hover:bg-muted/60 hover:text-foreground',
                isActive('/dashboard') && 'bg-muted/60 text-foreground'
              )
            "
          >
            Dashboard
          </RouterLink>
        </nav>

        <div class="flex items-center gap-2">
          <ThemeToggle />
          <div v-if="user" class="relative">
            <button
              @click="toggleUserMenu"
              class="relative flex items-center gap-1.5 sm:gap-2 rounded-full border border-border/70 bg-background px-2 sm:px-3 py-1 sm:py-1.5 text-left transition hover:border-primary/40 hover:bg-background/80"
            >
              <Avatar class="h-7 w-7 sm:h-8 sm:w-8">
                <AvatarImage
                  v-if="user.avatar"
                  :src="user.avatar"
                  :alt="user.name"
                />
                <AvatarFallback class="text-sm">
                  {{ user.name.charAt(0).toUpperCase() }}
                </AvatarFallback>
              </Avatar>
              <div
                class="hidden text-xs font-medium leading-tight sm:block"
              >
                <p class="text-foreground">{{ user.name }}</p>
                <p class="text-muted-foreground">Minha conta</p>
              </div>
              <ChevronDown class="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground transition-transform" :class="{ 'rotate-180': showUserMenu }" />
            </button>

            <!-- Dropdown Menu -->
            <Transition
              enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95"
              enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75"
              leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95"
            >
              <div
                v-if="showUserMenu"
                @click="closeUserMenu"
                class="absolute right-0 mt-2 w-52 sm:w-56 origin-top-right rounded-xl sm:rounded-2xl border border-border/70 bg-background/95 backdrop-blur-xl shadow-xl shadow-black/10"
              >
                <div class="p-2">
                  <div class="px-3 py-2 border-b border-border/50 mb-2">
                    <p class="text-sm font-semibold text-foreground">{{ user.name }}</p>
                    <p class="text-xs text-muted-foreground truncate">{{ user.email }}</p>
                  </div>

                  <RouterLink
                    to="/dashboard"
                    class="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
                  >
                    <LayoutDashboard class="h-4 w-4" />
                    Dashboard
                  </RouterLink>

                  <RouterLink
                    to="/dashboard/prompts"
                    class="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
                  >
                    <FileText class="h-4 w-4" />
                    Meus Prompts
                  </RouterLink>

                  <RouterLink
                    to="/dashboard/settings"
                    class="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted/60 hover:text-foreground"
                  >
                    <Settings class="h-4 w-4" />
                    Configurações
                  </RouterLink>

                  <div class="my-2 h-px bg-border/50" />

                  <button
                    @click="handleLogout"
                    class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-destructive transition hover:bg-destructive/10"
                  >
                    <LogOut class="h-4 w-4" />
                    Sair
                  </button>
                </div>
              </div>
            </Transition>

            <!-- Backdrop to close menu when clicking outside -->
            <div
              v-if="showUserMenu"
              @click="closeUserMenu"
              class="fixed inset-0 z-[-1]"
            />
          </div>
          <Button v-else size="sm" class="rounded-full" as-child>
            <RouterLink to="/login">
              <User class="mr-2 h-4 w-4" />
              Entrar
            </RouterLink>
          </Button>
        </div>
      </div>
    </div>
  </header>
</template>
