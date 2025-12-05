<script setup lang="ts">
import { useSEO } from '@/composables/useSEO'
import Hero from '@/components/landing/Hero.vue'
import AdvancedSearch from '@/components/landing/AdvancedSearch.vue'
import Features from '@/components/landing/Features.vue'
import PromptList from '@/components/prompts/PromptList.vue'

useSEO({
  title: 'Meus Prompts - Hub Brasileiro de Prompts de IA',
  description:
    'Organize suas ideias, publique versões refinadas e descubra inspirações criadas por quem vive IA no dia a dia.'
})
</script>

<template>
  <div class="relative isolate">
    <div
      class="pointer-events-none absolute inset-x-0 top-0 z-0 h-[500px] bg-[radial-gradient(65%_65%_at_top,rgba(var(--primary-rgb),0.18),transparent)]"
    />

    <Hero />
    <AdvancedSearch />
    <Features />

    <section class="relative overflow-hidden py-12 sm:py-16 md:py-24">
      <div class="pointer-events-none absolute inset-0 bg-muted/40" />
      <div class="relative container mx-auto px-4">
        <div class="mx-auto mb-8 sm:mb-10 md:mb-12 flex max-w-3xl flex-col gap-3 sm:gap-4 text-center">
          <p
            class="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground"
          >
            Social proof
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            Prompts em destaque
          </h2>
          <p class="text-base sm:text-lg text-muted-foreground">
            Curadoria diária com base em cópias salvas, notas e feedbacks da
            comunidade.
          </p>
        </div>
        <PromptList filter="popular" />
      </div>
    </section>

    <section class="relative py-12 sm:py-16 md:py-24">
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(var(--primary-rgb),0.12),transparent_50%)]"
      />
      <div class="relative container mx-auto px-4">
        <div class="mx-auto mb-8 sm:mb-10 md:mb-12 flex max-w-3xl flex-col gap-3 sm:gap-4 text-center">
          <p
            class="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground"
          >
            Últimas entradas
          </p>
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            Novidades
          </h2>
          <p class="text-base sm:text-lg text-muted-foreground">
            Veja o que criadores estão testando agora e acompanhe os prompts
            ainda em evolução.
          </p>
        </div>
        <PromptList filter="recent" />
      </div>
    </section>
  </div>
</template>
