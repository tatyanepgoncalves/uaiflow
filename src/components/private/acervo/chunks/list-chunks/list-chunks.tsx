// list-chunks.tsx
'use client'

import { Clock, Volume2 } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import useChunks from '@/hooks/chunks/use-chunks'
import useListChunks from '@/hooks/chunks/use-list-chunks'
import type { ChunkSearchResult } from '@/services/chunks-service'
import ChunksPagination from '../chunks-pagination'
import HighlightedSentence from '../highlighted-sentence'
import FilterChunks from './filter-chunks'
import FilterChunksEmpty from './filter-chunks-empty'
import ListEmpty from './list-empty'

interface ListChunksProps {
  userContextId: string
}

export default function ListChunks({ userContextId }: ListChunksProps) {
  const {
    chunks: chunksResponse,
    expression,
    isErrorChunks,
    isLoadingChunks,
    setExpression,
    setType,
    type,
  } = useChunks(userContextId)
  const chunks = chunksResponse
  const {
    currentPage,
    currentChunks,
    handlePageChange,
    totalPages,
  } = useListChunks({ chunks })
  const isEmpty =
    !!userContextId &&
    !isErrorChunks &&
    !isLoadingChunks &&
    chunks.length === 0
  const hasActiveFilters = Boolean(expression.trim() || type)

  // console.log('Chunks:', chunks)

  function clearFilters() {
    setExpression('')
    setType('')
  }

  return (
    <>
      <FilterChunks
        clearFilters={clearFilters}
        expression={expression}
        hasActiveFilters={hasActiveFilters}
        setExpression={setExpression}
        setType={setType}
        type={type}
      />

      {isEmpty && hasActiveFilters ? (
        <FilterChunksEmpty clearFilters={clearFilters} />
      ) : null}
      {isEmpty && !hasActiveFilters ? <ListEmpty /> : null}

      {!isLoadingChunks && chunks.length > 0 ? (
        /* Grid responsivo: 1 col (mobile), 2 cols (tablet md), 4 cols (desktop lg) */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {currentChunks.map((chunk: ChunkSearchResult) => (
            <Card
              className="flex flex-col justify-between space-y-4 rounded-xl p-5 shadow-sm"
              key={chunk.id}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="tertiary">
                    <p className="text-[10px] capitalize tracking-[0.28px]">
                      {chunk.type}
                    </p>
                  </Badge>

                  <div className="flex items-center gap-1.5 text-[#6B6684] text-[11px] tracking-[0.44px] dark:text-[#8E83B3]">
                    <Clock className="h-3 w-3 shrink-0" />
                    <p>data de revisão</p>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[#6B6684] text-[11px] tracking-[0.44px] dark:text-[#8E83B3]">
                    {chunk.associativePhoneticMethod}
                  </p>
                  <h2 className="font-bold text-xl uppercase tracking-[-0.5px]">
                    {chunk.expression}
                  </h2>

                  <p className="line-clamp-2 text-wrap font-light text-[#6B6684] text-xs dark:text-[#8E83B3]">
                    {chunk.meaning.join(', ')}
                  </p>
                </div>

                <div>
                  <HighlightedSentence
                    mark="bg-[#E6DEFF] px-2 py-0.5 font-bold text-[#551EE7] dark:border dark:border-[#6E44FF]/20 dark:bg-[#3B2282] dark:text-white rounded-full"
                    sentence={chunk.exampleSentence ?? ''}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between border-t pt-3 dark:border-border/12">
                <div className="flex w-fit items-center gap-1.5 rounded-full bg-[#F1EBFF] px-3 py-1 text-[#551EE7] dark:border dark:border-[#B892FF]/20 dark:bg-[#22183E] dark:text-[#CABEFF]">
                  <Volume2 className="h-3 w-3 shrink-0" strokeWidth={2.5} />
                  <p className="font-semibold text-xs">Ouvir</p>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    className="px-2 font-semibold text-xs tracking-[0.24px] dark:text-[#CFC7EA]"
                    render={<Link href={`/acervo/${chunk.slug}`} />}
                    variant="link"
                  >
                    Detalhes
                  </Button>
                  <Button size="sm" variant="default">
                    Praticar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      {!isLoadingChunks && chunks.length > 0 ? (
        <ChunksPagination
          currentPage={currentPage}
          onPageChange={handlePageChange}
          totalPages={totalPages}
        />
      ) : null}
    </>
  )
}
