import { api } from '@/lib/axios'
import type { GenerateAIChunksForm } from '@/schemas/ia/generate-ai-chunks-schema'
import type {
  AutocompleteChunksForm,
  CreateAIChunksForm,
  CreateChunkForm,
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

export async function createChunksAI(
  languageId: string,
  data: CreateAIChunksForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(`/chunks/autocomplete/${languageId}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunk, message } = response.data

  return { chunk, message, success: true }
}

export async function createChunk(
  userContextId: string,
  data: CreateChunkForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(`/chunks/${userContextId}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunk, message } = response.data

  console.log('Chunk criado: ', response.data)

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

  console.log('Autocomplete chunks: ', response.data)

  return { chunk, message, success: true }
}

export async function getOrCreateChunks(userContextId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/chunks/daily/${userContextId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunks, message } = response.data

  console.log('Get or create chunks: ', response.data)

  return { chunks, message, success: true }
}
