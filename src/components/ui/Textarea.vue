<script setup lang="ts">
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface TextareaProps {
  class?: string
  modelValue?: string
}

const props = withDefaults(defineProps<TextareaProps>(), {
  class: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const classes = computed(() =>
  cn(
    'flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
    props.class
  )
)

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :class="classes"
    :value="modelValue"
    @input="handleInput"
    v-bind="$attrs"
  />
</template>
