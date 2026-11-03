'use client'

import useCloudChunks from '@/hooks/chunks/use-cloud-chunks'
import useDashboard from '../dashboard/hooks/use-dashboard'
import CloudEmpty from './estado/cloud-empty'
import CloudError from './estado/cloud-error'
import CloudLoading from './estado/cloud-loading'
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
    isErrorChunksCloud,
    isLoadingChunksCloud,
    handleCompleteChunk,
    chunks,
  } = useCloudChunks({ userContextId })

  if (isLoadingChunksCloud && chunks) {
    return <CloudLoading />
  }

  if (isErrorChunksCloud) {
    return <CloudError />
  }

  if (chunks.length === 0) {
    return <CloudEmpty />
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
