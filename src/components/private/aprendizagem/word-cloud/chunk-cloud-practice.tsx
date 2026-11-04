'use client'

import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import HeaderChunkCloud from './header-chunk-cloud'
import useWordCloudPractice from '@/hooks/chunks/use-word-cloud-practice'
import ChunksCloud from './chunks-cloud'
import ModalPractice from '../modal-practice'

interface ChunkCloudPracticeProps {
  chunks: ChunkPracticeItem[]
  onCompleteChunk?: (chunkId: string, userInput: string) => void
}

export default function ChunkCloudPractice({
  chunks,
  onCompleteChunk,
}: ChunkCloudPracticeProps) {

  const {
    completedIds,
    handlePracticeSubmit,
    handleSelect,
    selectedChunk,
    setSelectedChunk,
    setUserInput,
    shuffledChunks,
    userInput,

   } = useWordCloudPractice({ chunks, onCompleteChunk })


  return (
    <section className="flex w-full items-center justify-center p-4">
      {/* border border-red-900 */}
      <div className="w-full max-w-6xl min-[1600px]:max-w-[1800px] flex flex-col gap-3 ">
        {/* CABEÇALHO */}
        <HeaderChunkCloud />
        {/* NUVEM DE CHUNKS */}
        <ChunksCloud handleSelect={handleSelect} shuffledChunks={shuffledChunks} selectedChunk={selectedChunk ?? null} completedIds={completedIds} />

        {/* MODAL DE PRÁTICA */}
        <ModalPractice
          selectedChunk={selectedChunk ?? null}
          setSelectedChunk={setSelectedChunk}
          handlePracticeSubmit={handlePracticeSubmit}
          setUserInput={setUserInput}
          userInput={userInput}
        />
      </div>
    </section>
  )
}
