import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueRouter from 'unplugin-vue-router/vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    VueRouter({
      routesFolder: 'src/pages',
      dts: 'src/typed-router.d.ts',
    }),
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['vue', 'vue-router'],
          'query-vendor': ['@tanstack/vue-query'],
          'ui-vendor': ['radix-vue'],
          'supabase-vendor': ['@supabase/supabase-js', '@supabase/ssr'],
        },
      },
    },
  },
  css: {
    postcss: './postcss.config.mjs',
  },
  ssr: {
    noExternal: ['radix-vue']
  }
})
