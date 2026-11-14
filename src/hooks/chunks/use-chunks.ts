import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getChunks } from '@/services/chunks-service'

export default function useChunks(userContextSlug: string) {
  const [expression, setExpression] = useState<string>('')
  const [language, setLanguage] = useState<string>('')
  const [type, setType] = useState<
    'COLLOCATION' | 'IDIOM' | 'PHRASAL VERB' | 'FIXED PHRASE' | 'CHUNK' | ''
  >('')
  const [page, setPage] = useState(1)
  const limit = 8

  const { data, isLoading, isError } = useQuery({
    enabled: !!userContextSlug,
    queryFn: () =>
      getChunks(userContextSlug, {
        expression: expression.trim() || undefined,
        limit,
        page,
        type: type || undefined,
      }),
    queryKey: ['chunks', userContextSlug, { expression, limit, page, type }],
  })

  function updateExpression(value: string) {
    setExpression(value)
    setPage(1)
  }

  function updateType(
    value:
      | 'COLLOCATION'
      | 'IDIOM'
      | 'PHRASAL VERB'
      | 'FIXED PHRASE'
      | 'CHUNK'
      | ''
  ) {
    setType(value)
    setPage(1)
  }

  return {
    chunks: data?.chunks ?? [],
    expression,
    isError,
    isLoading,
    language,
    limit,
    page,
    pagination: data?.pagination,
    setExpression: updateExpression,
    setLanguage,
    setPage,
    setType: updateType,
    type,
  }
}
