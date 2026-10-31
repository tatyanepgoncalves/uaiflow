'use client'

import { Clock, Volume2 } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import useChunks from '@/hooks/chunks/use-chunks'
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
    chunks,
    expression,
    isError,
    isLoading,
    limit,
    page,
    pagination,
    setExpression,
    setPage,
    setType,
    type,
  } = useChunks(userContextId)
  const hasNextPage = pagination
    ? page < pagination.totalPages
    : chunks.length === limit
  const isEmpty =
    !!userContextId && !isError && !isLoading && chunks.length === 0
  const hasActiveFilters = Boolean(expression.trim() || type)

  function clearFilters() {
    setExpression('')
    setType('')
  }

  function previousPage() {
    setPage((currentPage) => currentPage - 1)
  }

  function nextPage() {
    setPage((currentPage) => currentPage + 1)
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

      {!isLoading && chunks.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {chunks.map((chunk) => (
            <Card className="space-y-6 rounded-md p-6 shadow-md" key={chunk.id}>
              <div className="flex items-center justify-between">
                <Badge variant="tertiary">
                  <p className="text-[10px] capitalize tracking-[0.28px]">
                    {chunk.type}
                  </p>
                </Badge>
                <div className="flex items-center gap-2" />

                <div className="flex items-center gap-2 text-[#6B6684] text-[11px] tracking-[0.44px] dark:text-[#8E83B3]">
                  <Clock className="h-3 w-3 shrink-0" />
                  <p>data de revisão</p>
                </div>
              </div>

              <div className="space-y-0.5">
                <p className="text-[#6B6684] text-[11px] tracking-[0.44px] dark:text-[#8E83B3]">
                  {chunk.associativePhoneticMethod}
                </p>
                <h2 className="font-bold text-2xl uppercase tracking-[-0.5px]">
                  {chunk.expression}
                </h2>

                <p className="text-wrap font-light text-[#6B6684] text-sm md:text-md dark:text-[#8E83B3]">
                  {chunk.meaning}
                </p>
              </div>

              <div>
                <HighlightedSentence sentence={chunk.exampleSentence} />
              </div>

              <div className="flex items-center justify-between border-t pt-2 dark:border-border/12">
                <div className="flex w-fit items-center gap-2 rounded-full bg-[#F1EBFF] px-4 py-1 text-[#551EE7] dark:border dark:border-[#B892FF]/20 dark:bg-[#22183E] dark:text-[#CABEFF]">
                  <Volume2 className="h-3 w-3 shrink-0" strokeWidth={2.5} />
                  <p className="font-semibold text-sm">Ouvir</p>
                </div>

                <div>
                  <Button
                    className="font-semibold text-sm tracking-[0.24px] dark:text-[#CFC7EA]"
                    render={<Link href={`/acervo/${chunk.slug}`} />}
                    variant="link"
                  >
                    Detalhes
                  </Button>
                  <Button variant="default">Praticar</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      <ChunksPagination
        chunks={chunks}
        hasNextPage={hasNextPage}
        isLoading={isLoading}
        nextPage={nextPage}
        page={page}
        pagination={pagination}
        previousPage={previousPage}
      />
    </>
  )
}
