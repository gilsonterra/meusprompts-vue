<script setup lang="ts">
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface SkeletonProps {
  class?: string
}

const props = withDefaults(defineProps<SkeletonProps>(), {
  class: ''
})

const classes = computed(() =>
  cn('animate-pulse rounded-md bg-primary/10', props.class)
)
</script>

<template>
  <div :class="classes" v-bind="$attrs" />
</template>
