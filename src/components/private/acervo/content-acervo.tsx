'use client'

import useChunkDetail from "@/hooks/chunks/use-chunk-detail"
import useDashboard from "../dashboard/hooks/use-dashboard"
import useUserContextDetails from "@/hooks/contexts/use-user-context-details"
import AcervoLoading from "./states/acervo-loading"
import AcervoError from "./states/acervo-error"
import useChunks from "@/hooks/chunks/use-chunks"
import ChunksLoading from "./chunks/chunks-loading"
import AcervoHeader from "./acervo-header/acervo-header"
import Chunks from "./chunks/list-chunks/chunks"

interface ContentAcervoProps {
  userId: string
}

export default function ContentAcervo({ userId }: ContentAcervoProps) {
  const { selectedContext, isLoadingUserContexts } = useDashboard(userId)
  const userContextSlug = selectedContext?.slug || ''
  const userContextId = selectedContext?.id || ''
  
  const { isErrorUserContext, isLoadingUserContext, userContext } = useUserContextDetails(userContextSlug)

  return (
   <main className="w-full flex items-center justify-center p-4 sm:px-6 md:px-8 h-[80vh]">
      <div className="w-full max-w-7xl 2xl:max-w-full h-full space-y-3">   
        {isLoadingUserContext && !userContext && (
          <AcervoLoading />
        )}

        {isErrorUserContext && !userContext && !isLoadingUserContext && (
          <AcervoError />
        )}

        {!isLoadingUserContext && !isErrorUserContext && userContext && (
          <>
            <AcervoHeader
              languageId={userContext?.language?.id || ''}
              languageName={userContext?.language?.name || ''}
              totalChunks={selectedContext?.language.totalChunks ?? 0}
              totalSentences={selectedContext?.language.totalSentences ?? 0}
              userContextId={userContextId}
            />
            <Chunks  userContextId={userContextId} />
          </>
        )}
      </div>
   </main>
  )
}