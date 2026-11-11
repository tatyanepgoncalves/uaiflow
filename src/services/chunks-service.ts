import { api } from '@/lib/axios'
import type { GetChunksFilter } from '@/schemas/user-contexto/chunks/get-chunks-schema'
import type { UpdateChunkBySlugInput } from '@/schemas/user-contexto/chunks/update-chunk-by-slug-schema'
import type { Chunks } from '@/types/chunks'
import { getToken } from './auth-service'

export interface ChunksPagination {
  page: number
  total: number
  totalPages: number
}

export interface GetChunksResponse {
  chunks: Chunks[]
  pagination?: ChunksPagination
}

export async function getChunks(
  userContextId: string,
  filters?: GetChunksFilter
): Promise<GetChunksResponse> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  // Limpa filtros vazios ou indefinidos para não poluir a URL de requisição
  const cleanedParams = filters
    ? Object.fromEntries(
        Object.entries(filters).filter(
          ([_, value]) => value !== undefined && value !== ''
        )
      )
    : {}

  const response = await api.get(`/chunks/${userContextId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: cleanedParams,
  })

  const result = response.data
  const chunks = Array.isArray(result) ? result : result?.chunks

  if (!Array.isArray(chunks)) {
    throw new Error('Resposta inválida ao buscar chunks.')
  }

  return {
    chunks,
    pagination: Array.isArray(result) ? undefined : result.pagination,
  }
}

export async function getChunkBySlug(slug: string): Promise<Chunks> {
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
