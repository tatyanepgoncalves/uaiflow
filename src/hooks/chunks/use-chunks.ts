import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getChunks } from '@/services/chunks-service'

export default function useChunks(userContextId: string) {
  const [expression, setExpression] = useState<string>('')
  const [language, setLanguage] = useState<string>('')
  const [type, setType] = useState<
    'COLLOCATION' | 'IDIOM' | 'PHRASAL VERB' | 'FIXED PHRASE' | 'CHUNK' | ''
  >('')

  const {
    data: chunksResponse,
    isLoading: isLoadingChunks,
    isError: isErrorChunks,
  } = useQuery({
    enabled: !!userContextId,
    queryFn: () =>
      getChunks(userContextId, {
        expression: expression.trim() || undefined,
        type: type || undefined,
      }),
    queryKey: ['chunks', userContextId, { expression, type }],
  })

  function updateExpression(value: string) {
    setExpression(value)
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
  }

  return {
    chunks: chunksResponse?.chunks ?? [],
    expression,
    isErrorChunks,
    isLoadingChunks,
    language,
    setExpression: updateExpression,
    setLanguage,
    setType: updateType,
    type,
  }
}
