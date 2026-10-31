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
    data: chunks = [],
    isLoading,
    isError,
  } = useQuery({
    enabled: !!userContextId,
    queryFn: () =>
      getChunks(userContextId, {
        expression: expression.trim() || undefined,
        type: type || undefined,
      }),
    queryKey: ['chunks', userContextId, { expression, type }],
  })

  return {
    chunks,
    expression,
    isError,
    isLoading,
    language,
    setExpression,
    setLanguage,
    setType,
    type,
  }
}
