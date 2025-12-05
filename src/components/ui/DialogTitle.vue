<script setup lang="ts">
import { DialogTitle as DialogTitlePrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface DialogTitleProps {
  class?: string
}

const props = withDefaults(defineProps<DialogTitleProps>(), {
  class: ''
})

const classes = computed(() =>
  cn('text-lg font-semibold leading-none tracking-tight', props.class)
)
</script>

<template>
  <DialogTitlePrimitive :class="classes" v-bind="$attrs">
    <slot />
  </DialogTitlePrimitive>
</template>
