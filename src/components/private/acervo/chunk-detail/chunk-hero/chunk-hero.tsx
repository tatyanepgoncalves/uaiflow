import type { Chunks } from '@/types/chunks'
import ChunkInformation from './chunk-information'

interface ChunkHeroProps {
  chunkDetail: Chunks
  languageId: string
  userContextSlug: string
}

export default function ChunkHero({
  chunkDetail,
  languageId,
  userContextSlug,
}: ChunkHeroProps) {
  return (
    <section aria-label="Detalhes da expressão">
      <ChunkInformation
        chunk={chunkDetail}
        languageId={languageId}
        userContextSlug={userContextSlug}
      />
    </section>
  )
}
