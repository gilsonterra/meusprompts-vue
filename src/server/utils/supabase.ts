import { createServerClient, type CookieOptions } from '@supabase/ssr'
import type { H3Event } from 'h3'

export function createServerSupabaseClient(event: H3Event) {
  return createServerClient(
    process.env.VITE_SUPABASE_URL!,
    process.env.VITE_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name: string) => getCookie(event, name),
        set: (name: string, value: string, options: CookieOptions) =>
          setCookie(event, name, value, options),
        remove: (name: string, options: CookieOptions) =>
          deleteCookie(event, name, options)
      }
    }
  )
}
