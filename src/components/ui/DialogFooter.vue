<script setup lang="ts">
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface DialogFooterProps {
  class?: string
}

const props = withDefaults(defineProps<DialogFooterProps>(), {
  class: ''
})

const classes = computed(() =>
  cn(
    'flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2',
    props.class
  )
)
</script>

<template>
  <div :class="classes">
    <slot />
  </div>
</template>
