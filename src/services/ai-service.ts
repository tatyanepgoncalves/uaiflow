import { isAxiosError } from 'axios'
import { api } from '@/lib/axios'
import type {
  AutocompleteChunksForm,
  CreateAIChunksForm,
  CreateChunkForm,
  GenerateChunkForm,
} from '@/schemas/ia-chunks-schema'
import type { ExtractAiChunksBodyForm } from '@/schemas/ia/extract-chunks-schema'
import { getToken } from './auth-service'

// Extrai { message } devolvido pela API (404, 409, 503...) em vez do
// "Request failed with status code XXX" genérico do axios.
function toApiError(error: unknown, fallback: string) {
  if (isAxiosError(error)) {
    const apiMessage = (
      error.response?.data as { message?: string } | undefined
    )?.message
    return new Error(apiMessage ?? fallback, { cause: error })
  }
  return error instanceof Error ? error : new Error(fallback)
}

export async function generateAiChunks(
  userContextSlug: string,
  data: GenerateChunkForm
) {
  try {
    const token = await getToken()

    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }

    const response = await api.post(
      `/chunks/ai/generate/${userContextSlug}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    return response.data.chunks
  } catch (error) {
    console.log('Error ao gerar chunks via IA: ', (error as Error).message)
    throw new Error('Error ao gerar chunks via IA.', {
      cause: error,
    })
  }
}

export async function extractAiChunks(
  userContextSlug: string,
  data: ExtractAiChunksBodyForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  try {
    const response = await api.post(
      `/chunks/ai/extract/${userContextSlug}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const { chunks, message } = response.data

    return { chunks, message }
  } catch (error) {
    throw toApiError(error, 'Não foi possível extrair chunks com IA.')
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
  userContextSlug: string,
  data: CreateChunkForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  try {
    const response = await api.post(`/chunks/${userContextSlug}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const { chunk, message } = response.data

    return { chunk, message, success: true }
  } catch (error) {
    throw toApiError(error, 'Não foi possível cadastrar o chunk.')
  }
}

export async function autocompleteChunksAI(
  userContextSlug: string,
  data: AutocompleteChunksForm
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  try {
    const response = await api.post(
      `/chunks/autocomplete/${userContextSlug}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const { chunk, message } = response.data

    return { chunk, message, success: true }
  } catch (error) {
    throw toApiError(error, 'Não foi possível gerar o autocomplete.')
  }
}

export async function getChunksPractice(userContextSlug: string) {
  try {
    const token = await getToken()

    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }

    const response = await api.get(
      `/chunks/daily/${userContextSlug}/practice`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const { chunks, message } = response.data

    return {
      chunks,
      message,
      success: true,
    }
  } catch (error) {
    throw new Error('Error ao buscar os chunks de prática.', {
      cause: error,
    })
  }
}
