<script setup lang="ts">
import { AvatarImage as AvatarImagePrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface AvatarImageProps {
  src: string
  alt?: string
  class?: string
}

const props = withDefaults(defineProps<AvatarImageProps>(), {
  class: '',
  alt: ''
})

const classes = computed(() =>
  cn('aspect-square h-full w-full', props.class)
)
</script>

<template>
  <AvatarImagePrimitive
    :class="classes"
    :src="src"
    :alt="alt"
    v-bind="$attrs"
  />
</template>
