import { api } from '@/lib/axios'
import type {
  AutocompleteChunksForm,
  CreateAIChunksForm,
  CreateChunkForm,
} from '@/schemas/ia-chunks-schema'
import { getToken } from './auth-service'

export async function generateAiChunks(userContextSlug: string) {
  try {

    const token = await getToken()
  
    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }
  
    const response = await api.post(
      `/chunks/ai/generate/${userContextSlug}`,{},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
  
    return response.data.chunks
  } catch (error) {
    console.log('Error ao gerar chunks via IA: ', (error as Error).message)
    throw new Error('Error ao gerar chunks via IA.')
  }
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

  const { chunks, message } = response.data

  return { chunks, message, success: true }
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

export async function getChunksPractice(userContextSlug: string) {
  try {

      const token = await getToken()
    
      if (!token) {
        throw new Error('Token não encontrado ou inválido.')
      }
    
      const response = await api.get(`/chunks/daily/${userContextSlug}/practice`, {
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
  } catch (error) {
    console.log('Error: ', (error as Error).message)
    throw new Error('Error ao buscar os chunks de prática.')
  }
}

export async function getOrCreateChunks(userContextSlug: string) {
  try {
    const token = await getToken()

    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }

    const response = await api.get(`/chunks/daily/${userContextSlug}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    return response.data
  } catch (error: unknown) {
    console.log('Error: ', (error as Error).message)
    return 'Erro ao buscar os chunks diários.'
  }
}
