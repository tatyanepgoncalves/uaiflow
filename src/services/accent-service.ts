import { api } from '@/lib/axios'
import type { CreateAccentsBody } from '@/schemas/accents-schema'
import { getToken } from './auth-service'

export interface AccentItem {
  description: string[]
  flag: string | null
  id: string
  languageId: string
  name: string
  slug: string
}

export async function getAccentsByLanguage(id: string): Promise<AccentItem[]> {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.get(`/accents/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  const accents = response.data?.accents ?? response.data

  if (!Array.isArray(accents)) {
    throw new Error('Resposta inválida ao buscar sotaques.')
  }

  console.log('Sotaques do servidor: ', accents)

  return accents
}

export async function createAccent(data: CreateAccentsBody) {
  const token = await getToken()

  if (!token) {
    throw new Error('Token não encontrado ou inválido.')
  }

  const response = await api.post('/accents', data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      languageId: data.languageId,
    },
  })

  return response.data?.accent || response.data
}
