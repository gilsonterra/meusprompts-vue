<script setup lang="ts">
import { DialogDescription as DialogDescriptionPrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface DialogDescriptionProps {
  class?: string
}

const props = withDefaults(defineProps<DialogDescriptionProps>(), {
  class: ''
})

const classes = computed(() =>
  cn('text-sm text-muted-foreground', props.class)
)
</script>

<template>
  <DialogDescriptionPrimitive :class="classes" v-bind="$attrs">
    <slot />
  </DialogDescriptionPrimitive>
</template>
