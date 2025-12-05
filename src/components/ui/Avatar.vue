<script setup lang="ts">
import { AvatarRoot } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface AvatarProps {
  class?: string
}

const props = withDefaults(defineProps<AvatarProps>(), {
  class: ''
})

const classes = computed(() =>
  cn(
    'relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full',
    props.class
  )
)
</script>

<template>
  <AvatarRoot :class="classes" v-bind="$attrs">
    <slot />
  </AvatarRoot>
</template>
