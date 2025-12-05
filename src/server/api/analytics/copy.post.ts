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

    // Check if copy already tracked in last 1 minute (throttle)
    const { data: recentCopy } = await supabase
      .from('analytics_copies')
      .select('id')
      .eq('prompt_id', promptId)
      .eq('ip_address', ip)
      .gte('copied_at', new Date(Date.now() - 60 * 1000).toISOString())
      .single()

    if (recentCopy) {
      // Get total copies
      const { count } = await supabase
        .from('analytics_copies')
        .select('*', { count: 'exact', head: true })
        .eq('prompt_id', promptId)

      return { success: true, incremented: false, total: count }
    }

    // Get authenticated user
    const {
      data: { user }
    } = await supabase.auth.getUser()

    // Register new copy
    const { error } = await supabase.from('analytics_copies').insert({
      prompt_id: promptId,
      user_id: user?.id || null,
      ip_address: ip
    })

    if (error) throw error

    // Get updated total copies
    const { count } = await supabase
      .from('analytics_copies')
      .select('*', { count: 'exact', head: true })
      .eq('prompt_id', promptId)

    return { success: true, incremented: true, total: count }
  } catch (error) {
    console.error('Error tracking copy:', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Falha ao registrar cópia'
    })
  }
})
