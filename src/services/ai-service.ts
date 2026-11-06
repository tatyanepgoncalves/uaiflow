import { api } from '@/lib/axios'
import type { GenerateAIChunksForm } from '@/schemas/ia/generate-ai-chunks-schema'
import type {
  AutocompleteChunksForm,
  CreateAIChunksForm,
  CreateChunkForm,
} from '@/schemas/ia-chunks-schema'
import type { Chunks } from '@/types/chunks'
import { getToken } from './auth-service'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export async function generateAiChunks(
  userContextId: string,
  data: GenerateAIChunksForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(
    `/chunks/ai/generate/${userContextId}`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  return response.data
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

export async function getChunksPractice(userContextId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/chunks/daily/${userContextId}/practice`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunks, message } = response.data

  return {
    chunks,
    message,
    success: true,
  }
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

  const responseData: unknown = response.data
  const envelope = isRecord(responseData) ? responseData : null
  const data = isRecord(envelope?.data) ? envelope.data : envelope
  const rawChunks = Array.isArray(responseData) ? responseData : data?.chunks

  if (!Array.isArray(rawChunks)) {
    throw new Error('Resposta inválida ao buscar os chunks diários.')
  }

  const chunks: Chunks[] = rawChunks.map((rawChunk, index) => {
    if (!isRecord(rawChunk)) {
      throw new Error(`Chunk diário inválido na posição ${index}.`)
    }

    const nestedChunk = isRecord(rawChunk.chunk) ? rawChunk.chunk : null
    const rootSlug =
      typeof rawChunk.slug === 'string' ? rawChunk.slug.trim() : ''
    const nestedSlug =
      typeof nestedChunk?.slug === 'string' ? nestedChunk.slug.trim() : ''
    const chunkSlug =
      typeof rawChunk.chunkSlug === 'string' ? rawChunk.chunkSlug.trim() : ''
    const slug = rootSlug || nestedSlug || chunkSlug

    if (!slug) {
      throw new Error(`Slug ausente no chunk diário da posição ${index}.`)
    }

    return {
      ...rawChunk,
      ...nestedChunk,
      slug,
    } as Chunks
  })

  return {
    chunks,
    message: typeof data?.message === 'string' ? data.message : undefined,
    success: true,
  }
}
