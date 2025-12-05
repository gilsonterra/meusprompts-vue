/**
 * Verifica se pode incrementar contador de copy (throttle de 1 minuto)
 */
export function canIncrementCopy(lastCopyAt: string | null): boolean {
  if (!lastCopyAt) return true

  const now = new Date()
  const lastCopy = new Date(lastCopyAt)
  const diffMinutes = (now.getTime() - lastCopy.getTime()) / 1000 / 60

  return diffMinutes >= 1
}

/**
 * Extrai IP do request headers
 */
export function getClientIP(headers: Headers): string {
  // Tenta obter IP de headers comuns em ordem de prioridade
  const forwardedFor = headers.get('x-forwarded-for')
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim()
  }

  const realIP = headers.get('x-real-ip')
  if (realIP) {
    return realIP
  }

  return 'unknown'
}

/**
 * Formata número de views/copies/likes para exibição
 */
export function formatAnalyticsCount(count: number): string {
  if (count < 1000) return count.toString()
  if (count < 1000000) return `${(count / 1000).toFixed(1)}k`
  return `${(count / 1000000).toFixed(1)}M`
}

/**
 * Calcula taxa de engajamento (likes + copies / views)
 */
export function calculateEngagementRate(
  views: number,
  likes: number,
  copies: number
): number {
  if (views === 0) return 0
  return ((likes + copies) / views) * 100
}
