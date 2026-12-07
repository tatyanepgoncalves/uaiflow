import type { Chunks } from '@/types/chunks'
import ChunkInformation from './chunk-information'

interface ChunkHeroProps {
  chunkDetail: Chunks
}

export default function ChunkHero({ chunkDetail }: ChunkHeroProps) {
  return (
    <section aria-label="Detalhes da expressão">
      <ChunkInformation chunk={chunkDetail} key={chunkDetail.slug} />
    </section>
  )
}
