'use client'

import useCloudChunks from '@/hooks/chunks/use-cloud-chunks'
import useDashboard from '../dashboard/hooks/use-dashboard'
import WordCloudPractice from './word-cloud-practice'

interface CloudPracticeContentProps {
  userId: string
}

export default function CloudPracticeContent({
  userId,
}: CloudPracticeContentProps) {
  const { selectedContext } = useDashboard(userId)
  const userContextId = selectedContext?.id ?? null
  const {
    chunksCloud,
    isErrorChunksCloud,
    isLoadingChunksCloud,
    handleCompleteChunk,
    chunks,
  } = useCloudChunks({ userContextId })

  if (isLoadingChunksCloud) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-medium text-purple-600 dark:text-purple-400">
          Carregando sua nuvem de chunks...
        </p>
      </div>
    )
  }

  if (isErrorChunksCloud) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-medium text-red-600 dark:text-red-400">
          Não foi possível carregar seus chunks. Tente novamente.
        </p>
      </div>
    )
  }

  return (
    <main className="py-6">
      <WordCloudPractice
        chunks={chunks}
        onCompleteChunk={handleCompleteChunk}
      />
    </main>
  )
}
