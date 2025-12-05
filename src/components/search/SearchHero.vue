<script setup lang="ts">
interface SearchHeroProps {
  eyebrow: string
  title: string
  description: string
}

defineProps<SearchHeroProps>()
</script>

<template>
  <div class="space-y-1.5 sm:space-y-2">
    <p class="text-xs sm:text-sm font-semibold uppercase tracking-wide text-primary">
      {{ eyebrow }}
    </p>
    <h1 class="text-2xl sm:text-3xl font-bold">{{ title }}</h1>
    <p class="text-sm sm:text-base text-muted-foreground">{{ description }}</p>
  </div>
</template>
