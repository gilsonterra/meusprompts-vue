/**
 * Normaliza tags: lowercase, trim, deduplicação
 */
export function normalizeTags(tags: string[]): string[] {
  return Array.from(
    new Set(
      tags
        .map((tag) => tag.toLowerCase().trim())
        .filter((tag) => tag.length > 0)
    )
  )
}

/**
 * Parse tag input com suporte a Enter e vírgula
 */
export function parseTagInput(input: string): string[] {
  return normalizeTags(
    input
      .split(/[,\n]/)
      .map((tag) => tag.trim())
      .filter(Boolean)
  )
}

/**
 * Converte array de tags para string formatada
 */
export function formatTagsForDisplay(tags: string[]): string {
  return tags.join(', ')
}

/**
 * Extrai tags de uma string de texto
 */
export function extractHashtags(text: string): string[] {
  const hashtags = text.match(/#[\w]+/g) || []
  return normalizeTags(hashtags.map((tag) => tag.replace('#', '')))
}
