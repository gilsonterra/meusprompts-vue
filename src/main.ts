import { createApp } from 'vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { createHead } from '@unhead/vue/client'
import router from './router'
import App from './App.vue'
import './styles/globals.css'

const app = createApp(App)
const head = createHead()

// Setup Head for SEO
app.use(head)

// Setup Vue Query
app.use(VueQueryPlugin, {
  queryClientConfig: {
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutos
        refetchOnWindowFocus: false
      }
    }
  }
})

// Setup Router
app.use(router)

app.mount('#app')
