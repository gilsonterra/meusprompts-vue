<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { X } from 'lucide-vue-next'
import { useSupabase } from '@/composables/useSupabase'
import { parseTagInput, normalizeTags } from '@/lib/utils/tags'
import Button from '@/components/ui/Button.vue'
import Input from '@/components/ui/Input.vue'
import Textarea from '@/components/ui/Textarea.vue'
import Badge from '@/components/ui/Badge.vue'

interface PromptFormProps {
  initialData?: {
    id?: string
    title: string
    text: string
    tags: string[]
    status: 'draft' | 'publish'
  }
  mode?: 'create' | 'edit'
}

const props = withDefaults(defineProps<PromptFormProps>(), {
  mode: 'create'
})

const router = useRouter()
const supabase = useSupabase()

const tags = ref<string[]>(props.initialData?.tags || [])
const tagInput = ref('')
const isSubmitting = ref(false)

const promptSchema = toTypedSchema(
  z.object({
    title: z.string().min(3, 'Título deve ter no mínimo 3 caracteres'),
    text: z.string().min(10, 'Texto deve ter no mínimo 10 caracteres')
  })
)

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: promptSchema,
  initialValues: {
    title: props.initialData?.title || '',
    text: props.initialData?.text || ''
  }
})

const [title, titleAttrs] = defineField('title')
const [text, textAttrs] = defineField('text')

const handleTagInput = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    addTags(tagInput.value)
  }
}

const addTags = (input: string) => {
  if (!input.trim()) return

  const newTags = parseTagInput(input)
  const uniqueTags = normalizeTags([...tags.value, ...newTags])
  tags.value = uniqueTags
  tagInput.value = ''
}

const removeTag = (tagToRemove: string) => {
  tags.value = tags.value.filter((tag) => tag !== tagToRemove)
}

const onSubmit = handleSubmit(async (values, { resetForm }) => {
  isSubmitting.value = true

  try {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      throw new Error('Usuário não autenticado')
    }

    const promptData = {
      title: values.title,
      text: values.text,
      tags: tags.value,
      status: 'publish' as const,
      user_id: user.id
    }

    if (props.mode === 'edit' && props.initialData?.id) {
      // Update existing prompt
      const { error } = await supabase
        .from('prompts')
        .update(promptData)
        .eq('id', props.initialData.id)

      if (error) throw error
    } else {
      // Create new prompt
      const { error } = await supabase.from('prompts').insert(promptData)

      if (error) throw error
    }

    router.push('/dashboard')
  } catch (error) {
    console.error('Error saving prompt:', error)
    alert('Erro ao salvar prompt. Tente novamente.')
  } finally {
    isSubmitting.value = false
  }
})

const onSubmitDraft = handleSubmit(async (values) => {
  isSubmitting.value = true

  try {
    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      throw new Error('Usuário não autenticado')
    }

    const promptData = {
      title: values.title,
      text: values.text,
      tags: tags.value,
      status: 'draft' as const,
      user_id: user.id
    }

    if (props.mode === 'edit' && props.initialData?.id) {
      const { error } = await supabase
        .from('prompts')
        .update(promptData)
        .eq('id', props.initialData.id)

      if (error) throw error
    } else {
      const { error } = await supabase.from('prompts').insert(promptData)

      if (error) throw error
    }

    router.push('/dashboard')
  } catch (error) {
    console.error('Error saving draft:', error)
    alert('Erro ao salvar rascunho. Tente novamente.')
  } finally {
    isSubmitting.value = false
  }
})

const isPublished =
  props.mode === 'edit' && props.initialData?.status === 'publish'
</script>

<template>
  <form class="space-y-6">
    <div>
      <label for="title" class="block text-sm font-medium mb-2"> Título </label>
      <Input
        id="title"
        v-model="title"
        v-bind="titleAttrs"
        placeholder="Digite o título do prompt"
        :disabled="isPublished"
      />
      <p v-if="errors.title" class="text-sm text-destructive mt-1">
        {{ errors.title }}
      </p>
    </div>

    <div>
      <label for="text" class="block text-sm font-medium mb-2">
        Conteúdo do Prompt
      </label>
      <Textarea
        id="text"
        v-model="text"
        v-bind="textAttrs"
        placeholder="Digite o conteúdo do seu prompt"
        class="min-h-[240px]"
        :disabled="isPublished"
      />
      <p v-if="errors.text" class="text-sm text-destructive mt-1">
        {{ errors.text }}
      </p>
    </div>

    <div>
      <label for="tags" class="block text-sm font-medium mb-2"> Tags </label>
      <Input
        id="tags"
        v-model="tagInput"
        @keydown="handleTagInput"
        @blur="addTags(tagInput)"
        placeholder="Digite tags e pressione Enter ou vírgula"
        :disabled="isPublished"
      />
      <p class="text-xs text-muted-foreground mt-1">
        Pressione Enter ou vírgula para adicionar tags
      </p>

      <div v-if="tags.length > 0" class="flex flex-wrap gap-2 mt-3">
        <Badge
          v-for="tag in tags"
          :key="tag"
          variant="secondary"
          class="gap-1"
        >
          {{ tag }}
          <button
            v-if="!isPublished"
            type="button"
            @click="removeTag(tag)"
            class="ml-1 hover:text-destructive"
          >
            <X class="h-3 w-3" />
          </button>
        </Badge>
      </div>
    </div>

    <div class="flex gap-4">
      <Button
        type="button"
        variant="outline"
        @click="onSubmitDraft"
        :disabled="isSubmitting || isPublished"
      >
        {{ isSubmitting ? 'Salvando...' : 'Salvar Rascunho' }}
      </Button>

      <Button type="button" @click="onSubmit" :disabled="isSubmitting || isPublished">
        {{
          isSubmitting
            ? 'Publicando...'
            : mode === 'edit' && initialData?.status === 'draft'
              ? 'Publicar'
              : mode === 'edit'
                ? 'Atualizar'
                : 'Publicar'
        }}
      </Button>

      <Button
        type="button"
        variant="ghost"
        @click="router.back()"
        :disabled="isSubmitting"
      >
        Cancelar
      </Button>
    </div>

    <p v-if="isPublished" class="text-sm text-muted-foreground">
      Este prompt já foi publicado e não pode ser editado.
    </p>
  </form>
</template>
