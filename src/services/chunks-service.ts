import { api } from '@/lib/axios'
import type { GetChunksFilter } from '@/schemas/chunks/get-chunks-schema'
import type { UpdateChunkBySlugInput } from '@/schemas/chunks/update-chunk-by-slug-schema'
import { getToken } from './auth-service'


export interface GetChunksResponse {
  chunks: ChunkSearchResult[]
  message: string
}

export interface ChunkSearchResult {
  associativePhoneticMethod: string | null
  createdAt: string
  exampleSentence: string | null
  explanationContext: string | null
  expression: string
  id: string
  language: {
    id: string
    name: string
  }
  meaning: string[]
  slug: string
  type: string | null
  userProgress: {
    nextReviewAt: string | null
  }
}

export async function getChunks(
  userContextId: string,
  filters?: GetChunksFilter
): Promise<GetChunksResponse> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const cleanedParams = filters
    ? Object.fromEntries(
        Object.entries(filters).filter(
          ([, value]) => value !== undefined && value !== ''
        )
      )
    : {}

  const response = await api.get<GetChunksResponse>(
    `/chunks/${userContextId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: cleanedParams,
    }
  )

  return response.data
}

export async function getChunkBySlug(slug: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/chunk/${encodeURIComponent(slug)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const responseData = response.data
  const data = responseData?.data ?? responseData
  const result = data?.chunk ?? data

  if (!result || typeof result !== 'object') {
    throw new Error('Resposta inválida ao buscar o chunk.')
  }

  return result
}

export async function updateChunkBySlug(
  slug: string,
  data: UpdateChunkBySlugInput
) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.patch(`/chunk/update/${slug}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = response.data?.chunk || response.data

  return result
}
