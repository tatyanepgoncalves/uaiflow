'use client'

import { Badge } from "@/components/ui/badge"
import { Clock, Volume2 } from "lucide-react"
import type { ChunkSearchResult } from "@/services/chunks-service"
import HighlightedSentence from "../highlighted-sentence"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ChunkItemProps {
  chunk: ChunkSearchResult
  
}

export default function ChunkItem({ chunk }: ChunkItemProps) {
  return (
    <div className="w-full flex flex-col justify-between max-w-xl h-65 space-y-3 border border-input p-4 rounded-md">
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <Badge variant="tertiary">
            <p  className="text-[10px] tracking-[0.28px]">{chunk.type}</p>
          </Badge>

          

          <div className="flex items-center gap-1.5 text-[#6B6684] text-[11px] tracking-[0.44px] dark:text-[#8E83B3]">
            <Clock className="w-3 h-3 shrink-0" />
            <p>{chunk.userProgress.nextReviewAt ?? 'Sem data revisão'}</p>
          </div>

        </div>

        <div>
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
              className="text-zinc-400"
              text="text-zinc-400"
              sentence={chunk.exampleSentence ?? ''}
            />
          </div>
        </div>

      </div>

       <div className="flex items-center justify-between border-t pt-3 dark:border-border/12">
        <div className="flex w-fit items-center gap-1.5 rounded-full bg-[#F1EBFF] px-3 py-1 text-[#551EE7] dark:border dark:border-[#B892FF]/20 dark:bg-[#22183E] dark:text-[#CABEFF] cursor-not-allowed">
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
    </div>
  )
}
