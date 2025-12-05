import { createServerSupabaseClient } from '../../utils/supabase'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const searchTerm = (query.q as string) || ''

    const supabase = createServerSupabaseClient(event)

    // Get all published prompts with tags
    const { data: prompts, error } = await supabase
      .from('prompts')
      .select('tags')
      .eq('status', 'publish')

    if (error) throw error

    // Extract and count all tags
    const tagCounts = new Map<string, number>()

    prompts?.forEach((prompt) => {
      prompt.tags.forEach((tag: string) => {
        const normalizedTag = tag.toLowerCase()
        if (
          !searchTerm ||
          normalizedTag.includes(searchTerm.toLowerCase())
        ) {
          tagCounts.set(normalizedTag, (tagCounts.get(normalizedTag) || 0) + 1)
        }
      })
    })

    // Convert to array and sort by count
    const tags = Array.from(tagCounts.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20) // Return top 20 tags

    return { tags }
  } catch (error) {
    console.error('Error fetching tags:', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Falha ao buscar tags'
    })
  }
})
