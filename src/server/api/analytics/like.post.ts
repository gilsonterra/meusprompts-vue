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

    // Get authenticated user (required for likes)
    const {
      data: { user },
      error: authError
    } = await supabase.auth.getUser()

    if (authError || !user) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Autenticação necessária para curtir'
      })
    }

    // Check if user already liked this prompt
    const { data: existingLike } = await supabase
      .from('prompt_likes')
      .select('id')
      .eq('prompt_id', promptId)
      .eq('user_id', user.id)
      .single()

    if (existingLike) {
      // Unlike: remove existing like
      const { error: deleteError } = await supabase
        .from('prompt_likes')
        .delete()
        .eq('id', existingLike.id)

      if (deleteError) throw deleteError

      // Get updated total likes
      const { count } = await supabase
        .from('prompt_likes')
        .select('*', { count: 'exact', head: true })
        .eq('prompt_id', promptId)

      return { success: true, liked: false, total: count }
    } else {
      // Like: add new like
      const { error: insertError } = await supabase.from('prompt_likes').insert({
        prompt_id: promptId,
        user_id: user.id
      })

      if (insertError) throw insertError

      // Get updated total likes
      const { count } = await supabase
        .from('prompt_likes')
        .select('*', { count: 'exact', head: true })
        .eq('prompt_id', promptId)

      return { success: true, liked: true, total: count }
    }
  } catch (error) {
    console.error('Error toggling like:', error)

    throw createError({
      statusCode: 500,
      statusMessage: 'Falha ao processar curtida'
    })
  }
})
