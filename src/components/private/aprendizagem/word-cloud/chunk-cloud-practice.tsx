'use client'

import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import useWordCloudPractice from '@/hooks/chunks/use-word-cloud-practice'
import ChunksCloud from './chunks-cloud'
import HeaderChunkCloud from './header-chunk-cloud'

interface ChunkCloudPracticeProps {
  chunks: ChunkPracticeItem[]
}

export default function ChunkCloudPractice({
  chunks,
}: ChunkCloudPracticeProps) {
  const { completedIds, handleSelect, selectedChunk, shuffledChunks } =
    useWordCloudPractice({ chunks })

  return (
    <section
      className="flex h-screen w-full items-center justify-center px-6 py-4 max-lg:max-h-[83vh] md:min-h-190 md:px-8"
      // className="flex h-screen w-full items-center justify-center p-4  lg:max-h-[77vh] md:min-h-[70vh]"
    >
      {/* border border-red-900 */}
      <div className="flex w-full max-w-6xl flex-col gap-3 min-[1600px]:max-w-[1800px]">
        {/* CABEÇALHO */}
        <HeaderChunkCloud />
        {/* NUVEM DE CHUNKS */}
        <ChunksCloud
          completedIds={completedIds}
          handleSelect={handleSelect}
          selectedChunk={selectedChunk}
          shuffledChunks={shuffledChunks}
        />
      </div>
    </section>
  )
}
