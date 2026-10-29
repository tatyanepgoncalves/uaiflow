import { api } from '@/lib/axios'
import type { GenerateAIChunksForm } from '@/schemas/ia/generate-ai-chunks-schema'
import type {
  AutocompleteChunksForm,
  CreateAIChunksForm,
} from '@/schemas/ia-chunks-schema'
import { getToken } from './auth-service'

export async function generateAiChunksApi(data: GenerateAIChunksForm) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post('/chunks/ai', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunks, message } = response.data

  return { chunks, message, success: true }
}

export async function createChunksAI(data: CreateAIChunksForm) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post('chunks/generate-ai', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunk, message } = response.data

  return { chunk, message, success: true }
}

export async function autocompleteChunksAI(
  languageId: string,
  data: AutocompleteChunksForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(`chunks/autocomplete/${languageId}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunk, message } = response.data

  return { chunk, message, success: true }
}
