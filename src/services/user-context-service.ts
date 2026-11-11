import { api } from '@/lib/axios'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import type { UserContext } from '@/types/user-context'
import { getToken } from './auth-service'

interface GetUserContextResponse {
  contexts: UserContext[]
  message: string
}

export async function getUserContext(userId: string): Promise<UserContext[]> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get<GetUserContextResponse | UserContext[]>(
    `/contexts/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const contexts = Array.isArray(response.data)
    ? response.data
    : response.data.contexts

  if (!Array.isArray(contexts)) {
    throw new Error('Resposta inválida ao buscar os contextos do usuário.')
  }

  return contexts
}

export async function getUserContextBySlugDetails(userContextSlug: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/context/${userContextSlug}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = response.data?.context || response.data

  return result
}

export async function getChunksCount(userId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/contexts/chunks-count/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const result = response.data

  return result
}

export async function createUserContext(
  languageId: string,
  data: CreateUserContextBodyData
): Promise<{ id: string }> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post('/contexts', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      languageId: languageId || data.languageId,
    },
  })

  const context = response.data?.context ?? response.data?.userContext
  const id = context?.id ?? response.data?.contextId ?? response.data?.id

  if (typeof id !== 'string' || !id) {
    throw new Error(
      'O contexto foi criado, mas a resposta não trouxe seu identificador.'
    )
  }

  return { id }
}
