# Meus Prompts - Vite + Vue 3

> 🚀 Aplicação moderna para compartilhar prompts de IA construída com Vite, Vue 3, TypeScript e Supabase

## 📋 Sobre o Projeto

Este projeto foi criado seguindo a documentação completa de migração localizada em `/home/gilsonterra/Development/meusprompts-v2/claudedocs`. A aplicação implementa todas as funcionalidades do projeto original Next.js + React, mas utilizando Vue 3 e Vite.

## ✨ Tecnologias

### Core
- **Vue 3.5** - Composition API com `<script setup>`
- **Vite 6** - Build tool ultra-rápido
- **TypeScript** - Strict mode ativado
- **Vue Router 4.5** - File-based routing com unplugin-vue-router

### UI & Styling
- **TailwindCSS v4** - Utility-first CSS
- **Radix Vue** - Componentes acessíveis e não estilizados
- **Lucide Vue Next** - Ícones SVG
- **class-variance-authority** - Variantes de componentes tipadas

### State & Data
- **TanStack Query Vue** - Data fetching e caching
- **VeeValidate** - Validação de formulários
- **Zod** - Schema validation
- **@vueuse/core** - Composables utilitários

### Backend & Auth
- **Supabase (@supabase/ssr)** - Auth e Database
- **Nitro** - Server-side rendering e API routes
- **h3** - HTTP framework para Nitro

## 📁 Estrutura do Projeto

```
meusprompts-vite-vue/
├── src/
│   ├── pages/                    # File-based routing
│   │   ├── index.vue             # Landing page
│   │   ├── login.vue             # Login
│   │   └── dashboard/
│   │       └── index.vue         # Dashboard
│   │
│   ├── components/
│   │   ├── ui/                   # Radix Vue components
│   │   │   ├── Button.vue
│   │   │   ├── Input.vue
│   │   │   ├── Card.vue
│   │   │   ├── Badge.vue
│   │   │   └── ...
│   │   ├── layout/               # Header, Footer
│   │   ├── landing/              # Hero, Features
│   │   ├── prompts/              # Domain components
│   │   └── theme/                # Theme toggle
│   │
│   ├── composables/              # Vue composables
│   │   ├── useSupabase.ts        # Supabase client
│   │   ├── useAuth.ts            # Authentication
│   │   ├── useSEO.ts             # Meta tags
│   │   └── useTheme.ts           # Dark mode
│   │
│   ├── lib/
│   │   ├── types/                # TypeScript types
│   │   ├── utils.ts              # Helper functions
│   │   └── supabase/             # Supabase utilities
│   │
│   ├── router/
│   │   ├── index.ts              # Router setup
│   │   └── guards.ts             # Navigation guards
│   │
│   ├── layouts/                  # Vue Router layouts
│   │   └── default.vue
│   │
│   ├── server/                   # Nitro server
│   │   ├── api/                  # API routes
│   │   ├── middleware/           # Server middleware
│   │   └── utils/                # Server utilities
│   │
│   ├── styles/
│   │   └── globals.css           # Tailwind + CSS vars
│   │
│   ├── App.vue                   # Root component
│   └── main.ts                   # Entry point
│
├── vite.config.ts                # Vite configuration
├── nitro.config.ts               # Nitro configuration
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript config
└── package.json
```

## 🚀 Como Usar

### 1. Pré-requisitos

- Node.js 20+
- pnpm 8+

### 2. Instalação

```bash
# Instalar dependências
pnpm install
```

### 3. Configuração

Crie um arquivo `.env` baseado no `.env.example`:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anon
VITE_APP_URL=http://localhost:3000
```

### 4. Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Acessar em: http://localhost:3000
```

### 5. Build para Produção

```bash
# Build client + server
pnpm build

# Preview local
pnpm preview
```

## 📚 Guias Rápidos

### Criar Nova Página

```vue
<!-- src/pages/nova-pagina.vue -->
<script setup lang="ts">
import { useSEO } from '@/composables/useSEO'

useSEO({
  title: 'Título da Página',
  description: 'Descrição da página'
})
</script>

<template>
  <div>
    <h1>Nova Página</h1>
  </div>
</template>
```

### Criar Composable

```typescript
// src/composables/useMeuComposable.ts
import { ref } from 'vue'

export function useMeuComposable() {
  const state = ref(0)

  const increment = () => {
    state.value++
  }

  return {
    state,
    increment
  }
}
```

### Usar Supabase

```vue
<script setup lang="ts">
import { useSupabase } from '@/composables/useSupabase'
import { useQuery } from '@tanstack/vue-query'

const supabase = useSupabase()

const { data: prompts } = useQuery({
  queryKey: ['prompts'],
  queryFn: async () => {
    const { data } = await supabase
      .from('prompts')
      .select('*')
      .eq('status', 'publish')
    return data
  }
})
</script>
```

## 🔐 Autenticação

### Fluxo OAuth

1. Usuário clica em "Login com Google/GitHub"
2. Redirect para página de OAuth do Supabase
3. Callback em `/auth/callback`
4. Redirect para `/dashboard`

### Proteção de Rotas

```vue
<script setup lang="ts">
// Rota requer autenticação
defineOptions({
  meta: {
    requiresAuth: true
  }
})
</script>
```

## 🎨 Temas

A aplicação suporta tema claro/escuro:

```vue
<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <button @click="toggleTheme">
    {{ isDark ? '🌙' : '☀️' }}
  </button>
</template>
```

## 📖 Documentação Completa

Para documentação detalhada sobre migração e funcionalidades, consulte:

```
/home/gilsonterra/Development/meusprompts-v2/claudedocs/
├── README-MIGRACAO.md           # Visão geral
├── MIGRACAO-VITE-VUE-SSR.md     # Guia completo
├── QUICK-REFERENCE.md           # Referência rápida
├── ROTAS-E-ESTRUTURA.md         # Rotas e estrutura
├── COMPONENTES-UI-MAPPING.md    # Conversão de componentes
├── API-ROUTES-SSR.md            # API e SSR
└── EXEMPLOS-PRATICOS.md         # Exemplos práticos
```

## 🔧 Scripts Disponíveis

```bash
pnpm dev         # Desenvolvimento
pnpm build       # Build para produção
pnpm preview     # Preview do build
pnpm type-check  # Verificar tipos TypeScript
```

## 📦 Deploy

### Vercel

1. Conecte o repositório no Vercel
2. Configure as variáveis de ambiente
3. Deploy automático em cada push

### Configuração no Supabase

Atualize as URLs de redirect OAuth:

```
http://localhost:3000/auth/callback
https://seu-dominio.vercel.app/auth/callback
```

## 🤝 Contribuindo

Este projeto foi criado seguindo as melhores práticas de Vue 3 e TypeScript. Ao contribuir:

1. Mantenha o código TypeScript strict
2. Use Composition API com `<script setup>`
3. Siga os padrões de nomenclatura Vue
4. Mantenha componentes acessíveis (Radix Vue)
5. Use TailwindCSS para estilização

---

**Desenvolvido com ❤️ usando Vue 3 + Vite + TypeScript**
