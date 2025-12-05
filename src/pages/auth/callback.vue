<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSupabase } from '@/composables/useSupabase'

const router = useRouter()
const supabase = useSupabase()

onMounted(async () => {
  try {
    // Handle OAuth callback
    const {
      data: { session },
      error
    } = await supabase.auth.getSession()

    if (error) throw error

    if (session) {
      // Redirect to dashboard after successful login
      router.push('/dashboard')
    } else {
      // No session, redirect to login
      router.push('/login')
    }
  } catch (error) {
    console.error('Error handling auth callback:', error)
    router.push('/login')
  }
})
</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <div class="text-center">
      <div
        class="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"
      />
      <p class="mt-4 text-muted-foreground">Autenticando...</p>
    </div>
  </div>
</template>
