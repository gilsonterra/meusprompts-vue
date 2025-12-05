import { ref, computed } from 'vue'
import { useSupabase } from './useSupabase'
import type { User, Session } from '@supabase/supabase-js'

const user = ref<User | null>(null)
const session = ref<Session | null>(null)
const loading = ref(true)
let initialized = false

// Initialize auth state
async function initializeAuth() {
  if (initialized) return
  initialized = true

  const supabase = useSupabase()

  try {
    const { data: { session: currentSession } } = await supabase.auth.getSession()
    session.value = currentSession
    user.value = currentSession?.user ?? null

    supabase.auth.onAuthStateChange((_event, newSession) => {
      session.value = newSession
      user.value = newSession?.user ?? null
    })
  } finally {
    loading.value = false
  }
}

// Auto-initialize on first import (client-side only)
if (typeof window !== 'undefined') {
  initializeAuth()
}

export function useAuth() {
  const supabase = useSupabase()

  const signInWithOAuth = (provider: 'google' | 'github') => {
    return supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    user.value = null
    session.value = null
  }

  return {
    user: computed(() => user.value),
    session: computed(() => session.value),
    loading: computed(() => loading.value),
    isAuthenticated: computed(() => !!user.value),
    signInWithOAuth,
    signOut
  }
}
