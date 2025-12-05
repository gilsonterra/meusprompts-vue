import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/lib/types'

let supabaseClient: ReturnType<typeof createBrowserClient<Database>> | null = null

export function useSupabase() {
  if (!supabaseClient) {
    supabaseClient = createBrowserClient<Database>(
      import.meta.env.VITE_SUPABASE_URL,
      import.meta.env.VITE_SUPABASE_ANON_KEY
    )
  }
  return supabaseClient
}
