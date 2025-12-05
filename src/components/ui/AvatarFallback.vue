<script setup lang="ts">
import { AvatarFallback as AvatarFallbackPrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface AvatarFallbackProps {
  class?: string
}

const props = withDefaults(defineProps<AvatarFallbackProps>(), {
  class: ''
})

const classes = computed(() =>
  cn(
    'flex h-full w-full items-center justify-center rounded-full bg-muted',
    props.class
  )
)
</script>

<template>
  <AvatarFallbackPrimitive :class="classes" v-bind="$attrs">
    <slot />
  </AvatarFallbackPrimitive>
</template>
