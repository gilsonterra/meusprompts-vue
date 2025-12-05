<script setup lang="ts">
import { computed } from 'vue'
import { Eye, Copy, Heart, Edit, Trash2 } from 'lucide-vue-next'
import Badge from '@/components/ui/Badge.vue'
import Avatar from '@/components/ui/Avatar.vue'
import AvatarImage from '@/components/ui/AvatarImage.vue'
import AvatarFallback from '@/components/ui/AvatarFallback.vue'
import Button from '@/components/ui/Button.vue'
import type { Prompt, PromptWithAnalytics } from '@/lib/types'
import { formatAnalyticsCount } from '@/lib/utils/analytics'

interface PromptCardProps {
  prompt: Prompt | PromptWithAnalytics
  showAuthor?: boolean
  showActions?: boolean
}

const props = withDefaults(defineProps<PromptCardProps>(), {
  showAuthor: true,
  showActions: false
})

const emit = defineEmits<{
  delete: [id: string]
}>()

const preview = computed(() => {
  return props.prompt.text.length > 150
    ? props.prompt.text.slice(0, 150) + '...'
    : props.prompt.text
})

const highlightedTags = computed(() => props.prompt.tags.slice(0, 3))
const remainingTags = computed(() => props.prompt.tags.length - highlightedTags.value.length)

const analytics = computed(() => {
  return 'analytics' in props.prompt ? props.prompt.analytics : null
})
</script>

<template>
  <article
    class="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-border/60 bg-gradient-to-b from-background via-background/95 to-background/80 p-6 shadow-lg shadow-primary/5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-primary/30"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_90%_at_0%_0%,rgba(var(--primary-rgb),0.12),transparent)] opacity-0 transition group-hover:opacity-100"
    />
    <div class="relative flex h-full flex-col gap-6">
      <div class="flex items-start justify-between gap-4">
        <div class="space-y-3">
          <Badge
            v-if="highlightedTags[0]"
            variant="secondary"
            class="rounded-full bg-primary/10 text-primary"
          >
            {{ highlightedTags[0] }}
          </Badge>
          <RouterLink
            :to="`/prompt/${prompt.id}`"
            class="block transition hover:text-primary"
          >
            <h3 class="text-xl font-semibold leading-tight line-clamp-2">
              {{ prompt.title }}
            </h3>
          </RouterLink>
        </div>

        <div
          v-if="analytics"
          class="rounded-2xl border border-border/60 bg-card/70 px-4 py-3 text-right text-xs text-muted-foreground"
        >
          <p class="font-semibold text-foreground">
            {{ formatAnalyticsCount(analytics.copies) }}
          </p>
          <p>Cópias</p>
        </div>
      </div>

      <div
        class="rounded-2xl border border-border/70 bg-background/80 p-4 text-sm text-muted-foreground"
      >
        <p class="line-clamp-3">
          {{ preview }}
        </p>
      </div>

      <div v-if="highlightedTags.length > 0" class="flex flex-wrap gap-2 text-xs">
        <span
          v-for="tag in highlightedTags"
          :key="tag"
          class="rounded-full border border-border/50 px-3 py-1 font-medium text-muted-foreground"
        >
          {{ tag }}
        </span>
        <span
          v-if="remainingTags > 0"
          class="rounded-full border border-border/50 px-3 py-1 text-muted-foreground"
        >
          +{{ remainingTags }}
        </span>
      </div>

      <div
        class="mt-auto flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <RouterLink
          v-if="showAuthor && prompt.user"
          :to="`/user/${prompt.user.id}`"
          class="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2 transition hover:border-border/70 hover:bg-muted/30"
        >
          <Avatar class="h-9 w-9">
            <AvatarImage
              v-if="prompt.user.avatar"
              :src="prompt.user.avatar"
              :alt="prompt.user.name"
            />
            <AvatarFallback>
              {{ prompt.user.name.charAt(0).toUpperCase() }}
            </AvatarFallback>
          </Avatar>
          <div>
            <p class="text-sm font-semibold">{{ prompt.user.name }}</p>
            <p class="text-xs text-muted-foreground">Autor</p>
          </div>
        </RouterLink>

        <div v-if="showActions" class="flex items-center gap-2">
          <RouterLink :to="`/dashboard/prompts/${prompt.id}/edit`">
            <Button size="sm" variant="outline">
              <Edit class="h-4 w-4" />
            </Button>
          </RouterLink>
          <Button
            size="sm"
            variant="outline"
            @click="emit('delete', prompt.id)"
          >
            <Trash2 class="h-4 w-4 text-destructive" />
          </Button>
        </div>

        <div
          v-if="analytics && !showActions"
          class="flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
        >
          <span class="flex items-center gap-1">
            <Eye class="h-4 w-4" />
            {{ formatAnalyticsCount(analytics.views) }}
          </span>
          <span class="flex items-center gap-1">
            <Copy class="h-4 w-4" />
            {{ formatAnalyticsCount(analytics.copies) }}
          </span>
          <span class="flex items-center gap-1">
            <Heart class="h-4 w-4" />
            {{ formatAnalyticsCount(analytics.likes) }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
