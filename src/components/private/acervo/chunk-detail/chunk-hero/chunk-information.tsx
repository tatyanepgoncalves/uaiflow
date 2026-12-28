'use client'

import { Separator } from '@/components/ui/separator'
import useChunkEditor from '@/hooks/chunks/use-chunk-editor'
import type { Chunks } from '@/types/chunks'
import ChunkExamples from './chunk-examples'
import ChunkHero from './chunk-hero'

interface ChunkInformationProps {
  chunk: Chunks
}

export default function ChunkInformation({ chunk }: ChunkInformationProps) {
  const chunkEditor = useChunkEditor({ chunk, slug: chunk.slug })

  return (
    <section aria-label="Detalhes da expressão" className="space-y-6">
      <ChunkHero chunk={chunk} isEditing={chunkEditor.isEditing} />

      <Separator />

      <ChunkExamples
        contextExamples={chunkEditor.draft.contextExamples}
        isEditing={chunkEditor.isEditing}
      />
    </section>
  )
}
