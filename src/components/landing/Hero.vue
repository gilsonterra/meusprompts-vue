<script setup lang="ts">
import {
  ArrowRight,
  LayoutGrid,
  Sparkles,
  Star,
  TrendingUp
} from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
</script>

<template>
  <section class="relative overflow-hidden">
    <div
      class="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background"
    />
    <div
      class="absolute inset-0 bg-[radial-gradient(80%_60%_at_10%_20%,rgba(var(--primary-rgb),0.18),transparent)]"
    />
    <div
      class="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(99,102,241,0.10),transparent)]"
    />
    <div
      class="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/20 to-transparent lg:block"
    />

    <div class="container relative z-10 mx-auto px-4 py-12 sm:py-16 md:py-24 lg:py-32">
      <div class="grid gap-12 sm:gap-14 lg:gap-16 lg:grid-cols-2 lg:items-center">
        <div class="space-y-6 sm:space-y-8 md:space-y-10">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm font-medium backdrop-blur"
          >
            <Sparkles class="h-3 sm:h-4 w-3 sm:w-4 text-primary" />
            <span class="text-primary">Hub brasileiro de prompts</span>
          </div>

          <div>
            <p
              class="mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-[0.35em] text-muted-foreground"
            >
              Comunidade Curada
            </p>
            <h1
              class="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Prompts melhores, workflows mais rápidos e resultados consistentes.
            </h1>
          </div>

          <p
            class="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
          >
            Organize suas ideias, publique versões refinadas e descubra
            inspirações criadas por quem vive IA no dia a dia. Design limpo,
            foco no conteúdo e curadoria em tempo real.
          </p>

          <div class="flex flex-col gap-2.5 sm:gap-3 sm:flex-row">
            <Button
              size="lg"
              class="h-11 sm:h-12 rounded-xl sm:rounded-2xl px-6 sm:px-8 text-sm sm:text-base font-semibold shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl"
              as-child
            >
              <RouterLink to="/search">
                Explorar Prompts
                <ArrowRight class="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </RouterLink>
            </Button>
            <Button
              size="lg"
              variant="outline"
              class="h-11 sm:h-12 rounded-xl sm:rounded-2xl border-border/70 px-6 sm:px-8 text-sm sm:text-base font-semibold hover:border-primary/40 hover:bg-primary/5"
              as-child
            >
              <RouterLink to="/login"> Criar Conta </RouterLink>
            </Button>
          </div>

          <div class="grid gap-4 sm:gap-6 grid-cols-3">
            <div
              v-for="item in [
                { value: '1.2k+', label: 'Prompts publicados' },
                { value: '540+', label: 'Criadores verificados' },
                { value: '12k+', label: 'Cópias realizadas' }
              ]"
              :key="item.label"
              class="rounded-xl sm:rounded-2xl border border-border/60 bg-card/60 px-3 sm:px-5 py-3 sm:py-4 shadow-sm backdrop-blur"
            >
              <p class="text-xl sm:text-2xl md:text-3xl font-semibold">{{ item.value }}</p>
              <p class="text-xs sm:text-sm text-muted-foreground">{{ item.label }}</p>
            </div>
          </div>
        </div>

        <div class="relative flex w-full justify-center lg:justify-end">
          <div class="absolute inset-0 -top-20 blur-3xl">
            <div
              class="h-full w-full rounded-full bg-primary/30 opacity-40"
            />
          </div>
          <div
            class="relative w-full max-w-lg rounded-[32px] border border-white/10 bg-card/70 p-1 shadow-2xl shadow-primary/20 backdrop-blur"
          >
            <div
              class="rounded-[28px] border border-border/80 bg-gradient-to-b from-background via-background/95 to-background/80 p-8"
            >
              <div class="mb-6 flex items-center justify-between">
                <div>
                  <p
                    class="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground"
                  >
                    Destaque da semana
                  </p>
                  <h3 class="text-2xl font-semibold">
                    Prompt de Discovery Call
                  </h3>
                </div>
                <div
                  class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"
                >
                  <TrendingUp class="h-6 w-6" />
                </div>
              </div>

              <div
                class="space-y-4 rounded-3xl border border-border/70 bg-background/80 p-6 text-sm leading-relaxed text-muted-foreground"
              >
                <p class="text-base text-foreground">
                  📋 Contexto: SDR iniciando contato com leads inbound no setor
                  SaaS.
                </p>
                <p class="text-sm italic text-muted-foreground">
                  "Você é um especialista em vendas consultivas. Conduza uma
                  discovery call completa baseada em problemas reais do cliente
                  e proponha próximos passos práticos."
                </p>
                <div class="flex flex-wrap gap-2 pt-2 text-xs">
                  <span
                    v-for="tag in ['Vendas', 'Português', 'Discovery']"
                    :key="tag"
                    class="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <div class="mt-6 grid gap-4 sm:grid-cols-2">
                <div
                  class="rounded-2xl border border-border/60 bg-card/80 p-4 text-sm"
                >
                  <p class="mb-2 flex items-center gap-2 text-muted-foreground">
                    <LayoutGrid class="h-4 w-4" />
                    Coleções
                  </p>
                  <p class="text-lg font-semibold">8 Workflows</p>
                </div>
                <div
                  class="rounded-2xl border border-border/60 bg-card/80 p-4 text-sm"
                >
                  <p class="mb-2 flex items-center gap-2 text-muted-foreground">
                    <Star class="h-4 w-4" />
                    Avaliação média
                  </p>
                  <p class="text-lg font-semibold">4.9 · 230 reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
