// Database types from Supabase
export type Database = {
  public: {
    Tables: {
      prompts: {
        Row: {
          id: string
          created_at: string
          title: string
          text: string
          tags: string[]
          status: 'draft' | 'publish'
          user_id: string
        }
        Insert: {
          id?: string
          created_at?: string
          title: string
          text: string
          tags: string[]
          status?: 'draft' | 'publish'
          user_id: string
        }
        Update: {
          id?: string
          created_at?: string
          title?: string
          text?: string
          tags?: string[]
          status?: 'draft' | 'publish'
          user_id?: string
        }
      }
      users: {
        Row: {
          id: string
          created_at: string
          name: string
          avatar: string | null
          email: string
          description: string | null
          updated_at: string
        }
        Insert: {
          id: string
          created_at?: string
          name: string
          avatar?: string | null
          email: string
          description?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          avatar?: string | null
          email?: string
          description?: string | null
          updated_at?: string
        }
      }
    }
  }
}

export type Prompt = Database['public']['Tables']['prompts']['Row']
export type User = Database['public']['Tables']['users']['Row']
export type NewPrompt = Database['public']['Tables']['prompts']['Insert']

// Analytics types
export type PromptAnalytics = {
  views: number
  copies: number
  likes: number
}

// Extended prompt with user and analytics
export type PromptWithUser = Prompt & {
  user: User
}

export type PromptWithAnalytics = Prompt & {
  user: User
  analytics: PromptAnalytics
}
