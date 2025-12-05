import type { Router } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { watch } from 'vue'

export function setupAuthGuard(router: Router) {
  router.beforeEach(async (to, from, next) => {
    const { isAuthenticated, loading } = useAuth()

    // Aguardar carregamento da sessão
    if (loading.value) {
      await new Promise<void>(resolve => {
        const unwatch = watch(loading, (val) => {
          if (!val) {
            unwatch()
            resolve()
          }
        })
      })
    }

    // Rotas que requerem autenticação
    if (to.meta.requiresAuth && !isAuthenticated.value) {
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
      return
    }

    // Rotas apenas para não autenticados
    if (to.meta.guest && isAuthenticated.value) {
      next('/dashboard')
      return
    }

    next()
  })
}
