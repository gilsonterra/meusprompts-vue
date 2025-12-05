import { useColorMode } from '@vueuse/core'
import { computed } from 'vue'

export function useTheme() {
  const mode = useColorMode({
    attribute: 'class',
    storageKey: 'theme',
    initialValue: 'system'
  })

  const toggleTheme = () => {
    mode.value = mode.value === 'dark' ? 'light' : 'dark'
  }

  return {
    theme: mode,
    toggleTheme,
    isDark: computed(() => mode.value === 'dark')
  }
}
