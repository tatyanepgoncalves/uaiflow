import type { ObjectiveType } from '@/hooks/objectives/use-meta-form'
import { api } from '@/lib/axios'
import type {
  CreateUserObjectivesBody,
  ListUserObjectivesFilters,
  UpdateUserObjectiveBody,
} from '@/schemas/user-objectives-schema'
import type { CEFRLevel } from '@/types/uaiFlow'
import { getToken } from './auth-service'

export async function getUserObjectives(
  userContextId: string,
  filters?: ListUserObjectivesFilters
) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  // Limpa filtros vazios ou indefinidos para não poluir a URL de requisição
  const cleanedParams = filters
    ? Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== undefined)
      )
    : {}

  const response = await api.get(`/user-objectives/${userContextId}`, {
    headers: { Authorization: `Bearer ${token}` },
    params: cleanedParams,
  })

  const { message, objectives } = response.data

  return { message, objectives }
}

export async function listUserObjectives(
  userContextSlug: string,
  filters?: ListUserObjectivesFilters
) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const cleanedParams = filters
    ? Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== undefined)
      )
    : {}

  // Envia o slug na URL para bater com a rota do backend
  const response = await api.get(`/user-objectives/${userContextSlug}`, {
    headers: { Authorization: `Bearer ${token}` },
    params: Object.keys(cleanedParams).length > 0 ? cleanedParams : undefined,
  })

  const { message, objectives } = response.data

  return { message, objectives }
}

export interface SuggestedObjective {
  description: string
  id: string
  label: string
  level: CEFRLevel
  title: string
  type: ObjectiveType
}

export interface SuggestUserObjectivesResponse {
  message: string
  objectives: SuggestedObjective[]
}

export async function suggestUserObjectives(
  userContextSlug: string
): Promise<SuggestUserObjectivesResponse> {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get<SuggestUserObjectivesResponse>(
    `/contexts/${userContextSlug}/objectives/suggest`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const { message, objectives } = response.data

  return { message, objectives }
}

export async function createUserObjective(
  userContextSlug: string,
  data: CreateUserObjectivesBody
) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post(`/user-objectives/${userContextSlug}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const { message, objective } = response.data

  return { message, objective }
}

export async function updateUserObjective(
  id: string,
  data: UpdateUserObjectiveBody
) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.patch(`/user-objectives/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const { message, objective } = response.data

  return { message, objective }
}

export async function deleteUserObjective(id: string) {
  const token = await getToken()
  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.delete(`/user-objectives/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  const { message, objective } = response.data

  return { message, objective }
}
