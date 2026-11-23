import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import type { ChunkSearchResult } from '@/services/chunks-service'
import { getChunks } from '@/services/chunks-service'

type ChunkType =
  | 'COLLOCATION'
  | 'IDIOM'
  | 'PHRASAL VERB'
  | 'FIXED PHRASE'
  | 'CHUNK'
  | ''

// Referência estável: um `[]` novo a cada render dispararia o
// useEffect([chunks]) do useListChunks sem necessidade.
const EMPTY_CHUNKS: ChunkSearchResult[] = []

export default function useChunks(userContextSlug: string) {
  const [expression, setExpression] = useState<string>('')
  const [language, setLanguage] = useState<string>('')
  const [type, setType] = useState<ChunkType>('')

  const {
    data: chunksResponse,
    isLoading: isLoadingChunks,
    isError: isErrorChunks,
  } = useQuery({
    enabled: !!userContextSlug,
    queryFn: () =>
      getChunks(userContextSlug, {
        expression: expression.trim() || undefined,
        type: type || undefined,
      }),
    queryKey: ['chunks', userContextSlug, { expression, type }],
  })

  return {
    // Antes: `chunksResponse` podia ser undefined (carregando / query
    // desabilitada) e `chunks.length` estourava nos consumidores.
    chunks: chunksResponse?.chunks ?? EMPTY_CHUNKS,
    expression,
    isErrorChunks,
    isLoadingChunks,
    language,
    setExpression,
    setLanguage,
    setType,
    type,
  }
}
