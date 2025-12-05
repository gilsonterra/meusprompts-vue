<script setup lang="ts">
import { TabsList as TabsListPrimitive } from 'radix-vue'
import { cn } from '@/lib/utils'
import { computed } from 'vue'

interface TabsListProps {
  class?: string
}

const props = withDefaults(defineProps<TabsListProps>(), {
  class: ''
})

const classes = computed(() =>
  cn(
    'inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground',
    props.class
  )
)
</script>

<template>
  <TabsListPrimitive :class="classes" v-bind="$attrs">
    <slot />
  </TabsListPrimitive>
</template>
