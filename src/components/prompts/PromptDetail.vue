<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Copy, Heart, Eye } from 'lucide-vue-next'
import Button from '@/components/ui/Button.vue'
import Badge from '@/components/ui/Badge.vue'
import Avatar from '@/components/ui/Avatar.vue'
import AvatarImage from '@/components/ui/AvatarImage.vue'
import AvatarFallback from '@/components/ui/AvatarFallback.vue'
import type { Prompt } from '@/lib/types'
import { formatAnalyticsCount } from '@/lib/utils/analytics'

interface PromptDetailProps {
  prompt: Prompt
  currentUserId?: string
  initialAnalytics?: {
    views: number
    copies: number
    likes: number
    userHasLiked: boolean
  }
}

const props = defineProps<PromptDetailProps>()

const router = useRouter()

const copied = ref(false)
const liked = ref(props.initialAnalytics?.userHasLiked || false)
const analytics = ref({
  views: props.initialAnalytics?.views || 0,
  copies: props.initialAnalytics?.copies || 0,
  likes: props.initialAnalytics?.likes || 0
})

// Track view on mount
onMounted(async () => {
  try {
    const response = await fetch('/api/analytics/view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ promptId: props.prompt.id })
    })
    const data = await response.json()
    if (data.incremented && data.total) {
      analytics.value.views = data.total
    }
  } catch (error) {
    console.error('Error tracking view:', error)
  }
})

const handleCopy = async () => {
  await navigator.clipboard.writeText(props.prompt.text)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)

  // Track copy
  try {
    const response = await fetch('/api/analytics/copy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ promptId: props.prompt.id })
    })
    const data = await response.json()
    if (data.success && data.total) {
      analytics.value.copies = data.total
    }
  } catch (error) {
    console.error('Error tracking copy:', error)
  }
}

const handleLike = async () => {
  if (!props.currentUserId) {
    router.push('/login')
    return
  }

  try {
    const response = await fetch('/api/analytics/like', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ promptId: props.prompt.id })
    })
    const data = await response.json()
    if (data.success) {
      liked.value = data.liked
      analytics.value.likes = data.total || 0
    }
  } catch (error) {
    console.error('Error toggling like:', error)
  }
}

const performanceMetrics = computed(() => {
  const baseMetrics = [
    {
      key: 'views',
      label: 'Visualizações',
      value: analytics.value.views,
      icon: Eye,
      gradient: 'from-blue-500/80 via-blue-500/50 to-blue-500/20'
    },
    {
      key: 'copies',
      label: 'Cópias',
      value: analytics.value.copies,
      icon: Copy,
      gradient: 'from-purple-500/80 via-primary/60 to-primary/20'
    },
    {
      key: 'likes',
      label: 'Curtidas',
      value: analytics.value.likes,
      icon: Heart,
      gradient: 'from-rose-500/80 via-rose-500/50 to-rose-500/20'
    }
  ]

  const maxValue = Math.max(1, ...baseMetrics.map((metric) => metric.value))
  return baseMetrics.map((metric) => ({
    ...metric,
    percentage: Math.max(6, Math.round((metric.value / maxValue) * 100))
  }))
})

const formattedDate = computed(() => {
  const date = new Date(props.prompt.createdAt)
  return date.toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<template>
  <article class="space-y-8">
    <!-- Header -->
    <header class="space-y-4">
      <h1 class="text-4xl font-bold">{{ prompt.title }}</h1>

      <div v-if="prompt.user" class="flex items-center gap-3">
        <RouterLink
          :to="`/user/${prompt.user.id}`"
          class="flex items-center gap-2 hover:opacity-80"
        >
          <Avatar>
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
            <p class="font-medium">{{ prompt.user.name }}</p>
            <p class="text-sm text-muted-foreground">{{ formattedDate }}</p>
          </div>
        </RouterLink>
      </div>

      <div v-if="prompt.tags.length > 0" class="flex flex-wrap gap-2">
        <Badge v-for="tag in prompt.tags" :key="tag" variant="secondary">
          {{ tag }}
        </Badge>
      </div>
    </header>

    <!-- Content -->
    <div class="prose dark:prose-invert max-w-none">
      <div class="bg-muted p-6 rounded-lg">
        <pre class="whitespace-pre-wrap font-sans">{{ prompt.text }}</pre>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-4 border-t pt-4">
      <Button @click="handleCopy" variant="default">
        <Copy class="mr-2 h-4 w-4" />
        {{ copied ? 'Copiado!' : 'Copiar Prompt' }}
      </Button>

      <Button :variant="liked ? 'default' : 'outline'" @click="handleLike">
        <Heart :class="['mr-2 h-4 w-4', liked ? 'fill-current' : '']" />
        {{ liked ? 'Curtido' : 'Curtir' }}
      </Button>

      <div
        class="flex items-center gap-6 ml-auto text-sm text-muted-foreground"
      >
        <span class="flex items-center gap-1">
          <Eye class="h-4 w-4" />
          <span>{{ formatAnalyticsCount(analytics.views) }}</span>
        </span>
        <span class="flex items-center gap-1">
          <Copy class="h-4 w-4" />
          <span>{{ formatAnalyticsCount(analytics.copies) }}</span>
        </span>
        <span class="flex items-center gap-1">
          <Heart class="h-4 w-4" />
          <span>{{ formatAnalyticsCount(analytics.likes) }}</span>
        </span>
      </div>
    </div>

    <!-- Performance Metrics -->
    <div class="rounded-2xl border border-border/60 bg-card/60 p-6">
      <h3 class="mb-4 text-lg font-semibold">Performance</h3>
      <div class="space-y-4">
        <div
          v-for="metric in performanceMetrics"
          :key="metric.key"
          class="space-y-2"
        >
          <div class="flex items-center justify-between text-sm">
            <div class="flex items-center gap-2">
              <component :is="metric.icon" class="h-4 w-4" />
              <span class="font-medium">{{ metric.label }}</span>
            </div>
            <span class="text-muted-foreground">
              {{ formatAnalyticsCount(metric.value) }}
            </span>
          </div>
          <div class="h-2 rounded-full bg-muted overflow-hidden">
            <div
              :class="['h-full rounded-full bg-gradient-to-r', metric.gradient]"
              :style="{ width: `${metric.percentage}%` }"
            />
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
