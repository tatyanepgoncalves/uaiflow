import { api } from '@/lib/axios'
import type { GetChunksFilter } from '@/schemas/chunks/get-chunks-schema'
import type { UpdateChunkBySlugInput } from '@/schemas/chunks/update-chunk-by-slug-schema'
import type { Chunks } from '@/types/chunks'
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
  userContextSlug: string,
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
    `/chunks/${userContextSlug}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: cleanedParams,
    }
  )

  return response.data
}

type ChunkDetailPayload = Chunks | { chunk: Chunks }
type ChunkDetailResponse = ChunkDetailPayload | { data: ChunkDetailPayload }

export async function getChunkBySlug(slug: string): Promise<Chunks> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get<ChunkDetailResponse>(
    `/chunk/${encodeURIComponent(slug)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const responseData = response.data
  const data = 'data' in responseData ? responseData.data : responseData
  const result = 'chunk' in data ? data.chunk : data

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

export async function deleteChunkBySlug(slug: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.delete(`/chunk/${encodeURIComponent(slug)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const { chunk, message } = response.data

  return { message, chunk }
}
