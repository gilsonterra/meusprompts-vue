<script setup lang="ts">
import { TabsRoot } from 'radix-vue'

interface TabsProps {
  defaultValue?: string
  modelValue?: string
  orientation?: 'horizontal' | 'vertical'
}

defineProps<TabsProps>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <TabsRoot
    :default-value="defaultValue"
    :model-value="modelValue"
    :orientation="orientation"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <slot />
  </TabsRoot>
</template>
