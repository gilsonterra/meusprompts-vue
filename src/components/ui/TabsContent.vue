<script setup lang="ts">
import { TabsContent as TabsContentPrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface TabsContentProps {
  value: string
  class?: string
}

const props = withDefaults(defineProps<TabsContentProps>(), {
  class: ''
})

const classes = computed(() =>
  cn(
    'mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    props.class
  )
)
</script>

<template>
  <TabsContentPrimitive :value="value" :class="classes" v-bind="$attrs">
    <slot />
  </TabsContentPrimitive>
</template>
