import { api } from '@/lib/axios'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import type { UserContext, UserContextResponse } from '@/types/user-context'
import { getToken } from './auth-service'

export async function getUserContext(userId: string) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(
    `/contexts/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )

  const result = response.data?.contexts || response.data

  return result
}

export async function getUserContextBySlugDetails(slug: string) {
  try {
    const token = await getToken()
  
    if (!token) {
      throw new Error('Token não encontrado ou inválido.')
    }
  
    const response = await api.get(`/context/${slug}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
  
    const result = response.data?.context || response.data
  
  
    return result

  } catch (error) {
    console.log(error.message)
    throw new Error('Erro ao carregar detalhes do contexto.')
  }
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
