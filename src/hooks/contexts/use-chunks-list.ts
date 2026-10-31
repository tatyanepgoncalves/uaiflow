'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

export function useChunksList(userContextId: string) {
  const [page, setPage] = useState(1)
  const limit = 20

  // Exemplo de requisição integrando com a query da API
  const { data, isLoading } = useQuery({
    queryKey: ['chunks', userContextId, page],
    queryFn: async () => {
      const res = await fetch(`/api/user-contexts/${userContextId}/chunks?page=${page}&limit=${limit}`)
      return res.json()
    },
  })

  return {
    chunks: data?.chunks || [],
    pagination: data?.pagination || { page: 1, totalPages: 1, total: 0 },
    page,
    setPage,
    isLoading,
  }
}