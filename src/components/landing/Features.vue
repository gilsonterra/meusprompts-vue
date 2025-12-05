<script setup lang="ts">
import {
  Zap,
  Heart,
  Search,
  BarChart3,
  Lock,
  Share2,
  Sparkles,
  FileText
} from 'lucide-vue-next'

const features = [
  {
    icon: Search,
    title: 'Busca Avançada',
    description:
      'Encontre prompts por título, conteúdo ou tags. Busca full-text em português.'
  },
  {
    icon: Sparkles,
    title: 'Prompts de Qualidade',
    description:
      'Acesse uma biblioteca curada de prompts testados e aprovados pela comunidade.'
  },
  {
    icon: BarChart3,
    title: 'Analytics em Tempo Real',
    description:
      'Acompanhe visualizações, cópias e curtidas dos seus prompts.'
  },
  {
    icon: Heart,
    title: 'Sistema de Curtidas',
    description:
      'Demonstre apreciação pelos melhores prompts e ajude outros a descobri-los.'
  },
  {
    icon: FileText,
    title: 'Rascunhos Privados',
    description:
      'Trabalhe nos seus prompts com calma antes de publicar para a comunidade.'
  },
  {
    icon: Share2,
    title: 'Compartilhamento Fácil',
    description: 'Copie e compartilhe prompts com um único clique.'
  },
  {
    icon: Lock,
    title: 'Login Seguro',
    description:
      'Autenticação via Google ou GitHub. Seus dados estão seguros.'
  },
  {
    icon: Zap,
    title: 'Rápido e Responsivo',
    description:
      'Interface moderna e rápida, funciona perfeitamente em qualquer dispositivo.'
  }
]
</script>

<template>
  <section class="py-24 md:py-32">
    <div class="container mx-auto px-4">
      <div
        class="mb-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
      >
        <div class="space-y-6">
          <p
            class="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground"
          >
            Camadas de valor
          </p>
          <h2 class="text-4xl font-bold tracking-tight sm:text-5xl">
            Uma plataforma pensada para times, freelancers e creators.
          </h2>
          <p class="text-lg text-muted-foreground">
            Recursos essenciais reunidos em uma experiência minimalista. Da
            curadoria ao compartilhamento, tudo foi desenhado para reduzir
            fricção e aumentar a qualidade das entregas.
          </p>
          <div class="grid gap-4 sm:grid-cols-2">
            <div
              v-for="item in [
                {
                  title: 'Bibliotecas compartilhadas',
                  caption: 'Coleções privadas e públicas.'
                },
                {
                  title: 'Fluxos aprovados',
                  caption: 'Versionamento com histórico.'
                }
              ]"
              :key="item.title"
              class="rounded-2xl border border-border/60 bg-card/60 px-6 py-5"
            >
              <p class="text-base font-semibold">{{ item.title }}</p>
              <p class="text-sm text-muted-foreground">{{ item.caption }}</p>
            </div>
          </div>
        </div>

        <div
          class="rounded-[32px] border border-border/60 bg-muted/30 p-10 shadow-xl shadow-primary/10"
        >
          <div class="space-y-6">
            <div>
              <p class="text-sm font-medium text-muted-foreground">
                Modo colaborativo
              </p>
              <p class="text-3xl font-semibold">
                Crie coleções visuais e compartilhe com o time.
              </p>
            </div>
            <p class="text-sm leading-relaxed text-muted-foreground">
              Blocos arrastáveis, comentários em contexto e insights automáticos
              ajudam a evoluir cada prompt rapidamente.
            </p>
          </div>
        </div>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(feature, index) in features"
          :key="index"
          class="group relative overflow-hidden rounded-3xl border border-border/70 bg-background/80 p-8 shadow-lg shadow-primary/5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-primary/20"
        >
          <div
            class="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"
          >
            <component :is="feature.icon" class="h-6 w-6" />
          </div>
          <h3 class="mb-2 text-xl font-semibold">{{ feature.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ feature.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
