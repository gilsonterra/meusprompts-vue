import { useSeoMeta, useHead } from '@unhead/vue'

export function useSEO(options: {
  title?: string
  description?: string
  image?: string
  url?: string
}) {
  const defaultTitle = 'Meus Prompts - Compartilhe prompts para IA'
  const defaultDescription = 'Plataforma para criar, publicar e compartilhar prompts para IA'
  const baseUrl = import.meta.env.VITE_APP_URL || 'https://meusprompts.vercel.app'

  const title = options.title
    ? `${options.title} | Meus Prompts`
    : defaultTitle

  useSeoMeta({
    title,
    description: options.description || defaultDescription,
    ogTitle: title,
    ogDescription: options.description || defaultDescription,
    ogImage: options.image || `${baseUrl}/og-image.png`,
    ogUrl: options.url || baseUrl,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: options.description || defaultDescription,
    twitterImage: options.image || `${baseUrl}/og-image.png`,
  })

  useHead({
    htmlAttrs: { lang: 'pt-BR' }
  })
}
