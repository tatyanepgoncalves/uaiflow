'use client'

import useCloudChunks from '@/hooks/chunks/use-cloud-chunks'
import useWordCloudPractice from '@/hooks/chunks/use-word-cloud-practice'
import useDashboard from '../dashboard/hooks/use-dashboard'
import ChunksCloudPractice from './chunks-cloud-practice'
import CloudEmpty from './state/cloud-empty'
import CloudError from './state/cloud-error'
import CloudLoading from './state/cloud-loading'

interface CentralContentProps {
  userId: string
}

export default function CentralContent({ userId }: CentralContentProps) {
  const { selectedContext } = useDashboard(userId)
  const userContextId = selectedContext?.id ?? ''
  const userContextSlug = selectedContext?.slug ?? null
  const { isErrorChunksCloud, isLoadingChunksCloud, chunks } = useCloudChunks({
    userContextId,
  })

  const { completedIds, handleSelect, selectedChunk, shuffledChunks } =
    useWordCloudPractice({ chunks })

  return (
    <section className="flex h-[80vh] max-h-[90vh] w-full items-center justify-center px-6 py-4 md:px-8 lg:h-[77vh]">
      <div className="flex w-full flex-col items-center justify-center space-y-8 max-2xl:max-w-7xl">
        {isLoadingChunksCloud && !isErrorChunksCloud && !chunks ? (
          <CloudLoading />
        ) : null}
        {isErrorChunksCloud && !chunks && !isLoadingChunksCloud ? (
          <CloudError />
        ) : null}

        {!(isLoadingChunksCloud || isErrorChunksCloud) &&
        chunks.length === 0 ? (
          <CloudEmpty userContextSlug={userContextSlug ?? ''} userContextId={userContextId ?? ''} />
        ) : (
          <ChunksCloudPractice
            completedIds={completedIds}
            handleSelect={handleSelect}
            selectedChunk={selectedChunk}
            shuffledChunks={shuffledChunks}
          />
        )}
      </div>
    </section>
  )
}
