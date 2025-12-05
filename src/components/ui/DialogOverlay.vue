<script setup lang="ts">
import { DialogOverlay as DialogOverlayPrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface DialogOverlayProps {
  class?: string
}

const props = withDefaults(defineProps<DialogOverlayProps>(), {
  class: ''
})

const classes = computed(() =>
  cn(
    'fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    props.class
  )
)
</script>

<template>
  <DialogOverlayPrimitive :class="classes" v-bind="$attrs" />
</template>
