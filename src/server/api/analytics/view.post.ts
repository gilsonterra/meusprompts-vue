import { createServerSupabaseClient } from '../../utils/supabase'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { promptId } = body

    if (!promptId) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Prompt ID é obrigatório'
      })
    }

    const supabase = createServerSupabaseClient(event)
    const ip = getRequestIP(event) || 'unknown'

    // Check if view already tracked in last 24h
    const { data: existingView } = await supabase
      .from('analytics_views')
      .select('id')
      .eq('prompt_id', promptId)
      .eq('ip_address', ip)
      .gte(
        'viewed_at',
        new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
      )
      .single()

    if (existingView) {
      // Get total views
      const { count } = await supabase
        .from('analytics_views')
        .select('*', { count: 'exact', head: true })
        .eq('prompt_id', promptId)

      return { success: true, incremented: false, total: count }
    }

    // Get authenticated user
    const {
      data: { user }
    } = await supabase.auth.getUser()

    // Register new view
    const { error } = await supabase.from('analytics_views').insert({
      prompt_id: promptId,
      user_id: user?.id || null,
      ip_address: ip
    })

    if (error) throw error

    // Get updated total views
    const { count } = await supabase
      .from('analytics_views')
      .select('*', { count: 'exact', head: true })
      .eq('prompt_id', promptId)

    return { success: true, incremented: true, total: count }
  } catch (error) {
    console.error('Error tracking view:', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Falha ao registrar visualização'
    })
  }
})
