import { defineNitroConfig } from 'nitropack/config'

export default defineNitroConfig({
  srcDir: 'src/server',
  preset: 'vercel',
  imports: {
    dirs: ['utils'],
  },
  runtimeConfig: {
    supabaseUrl: process.env.VITE_SUPABASE_URL,
    supabaseKey: process.env.VITE_SUPABASE_ANON_KEY,
    public: {
      appUrl: process.env.VITE_APP_URL,
    },
  },
  experimental: {
    asyncContext: true,
  },
  routeRules: {
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/api/**': { cors: true, headers: { 'cache-control': 'no-cache' } },
  },
})
