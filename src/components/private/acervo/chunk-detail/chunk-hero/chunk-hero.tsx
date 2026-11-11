import type { Chunks } from '@/types/chunks'
import ChunkInformation from './chunk-information'

interface ChunkHeroProps {
  chunkDetail: Chunks
}

export default function ChunkHero({ chunkDetail }: ChunkHeroProps) {
  return (
    <section className="lg:col-span-7 lg:col-start-1">
      <ChunkInformation chunk={chunkDetail} key={chunkDetail.slug} />
    </section>
  )
}
