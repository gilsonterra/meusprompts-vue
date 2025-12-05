<script setup lang="ts">
import { Github, Twitter, Heart } from 'lucide-vue-next'

const footerLinks = [
  {
    title: 'Produto',
    links: [
      { label: 'Explorar Prompts', href: '/search' },
      { label: 'Criadores', href: '/search/users' },
      { label: 'Dashboard', href: '/dashboard' }
    ]
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Documentação', href: '/docs' },
      { label: 'Blog', href: '/blog' },
      { label: 'Central de Ajuda', href: '/help' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacidade', href: '/privacy' },
      { label: 'Termos', href: '/terms' },
      { label: 'Cookies', href: '/cookies' }
    ]
  }
]

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/gilsonterra/meusprompts',
    icon: Github
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/meusprompts',
    icon: Twitter
  }
]

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-border/40 bg-background/90">
    <div class="container mx-auto px-4 py-6 mt-4">
      <div>
        <div
          class="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between"
        >
          <div class="max-w-sm space-y-5">
            <RouterLink
              to="/"
              class="inline-flex items-center gap-3 rounded-full border border-border/70 bg-card/80 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground transition hover:border-primary/40"
            >
              <span
                class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-base font-bold text-white shadow-primary/30"
              >
                MP
              </span>
              Meus Prompts
            </RouterLink>
            <p class="text-sm text-muted-foreground">
              Plataforma feita para quem cria prompts séria e profissionalmente.
              Publique, descubra e compartilhe resultados com a comunidade.
            </p>
            <div class="flex items-center gap-4">
              <a
                v-for="item in socials"
                :key="item.label"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
              >
                <component :is="item.icon" class="h-5 w-5" />
                <span class="sr-only">{{ item.label }}</span>
              </a>
            </div>
          </div>

          <div
            class="grid flex-1 grid-cols-1 gap-8 text-sm sm:grid-cols-2 lg:grid-cols-3"
          >
            <div v-for="section in footerLinks" :key="section.title">
              <p
                class="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground/80"
              >
                {{ section.title }}
              </p>
              <ul class="mt-4 space-y-3 text-muted-foreground">
                <li v-for="link in section.links" :key="link.href">
                  <RouterLink
                    :to="link.href"
                    class="group inline-flex items-center gap-2 transition hover:text-primary"
                  >
                    <span
                      class="h-px w-6 rounded-full bg-border transition group-hover:w-8 group-hover:bg-primary/60"
                    />
                    {{ link.label }}
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          class="mt-10 flex flex-col gap-4 border-t border-border/50 pt-6 text-sm text-muted-foreground lg:flex-row lg:items-center lg:justify-between"
        >
          <p>
            © {{ currentYear }} Meus Prompts. Construído com
            <Heart class="inline h-4 w-4 text-primary" fill="currentColor" />
            para a comunidade maker.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
