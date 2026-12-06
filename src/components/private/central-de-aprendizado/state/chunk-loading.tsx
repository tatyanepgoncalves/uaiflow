import { Loader2 } from 'lucide-react'

export default function ChunkLoading() {
  return (
    <div
      className="text-description-primary flex min-h-[60dvh] items-center justify-center gap-2 text-sm"
      role="status"
    >
      <Loader2
        aria-hidden="true"
        className="size-4 animate-spin motion-reduce:animate-none"
      />
      <span>Carregando expressão...</span>
    </div>
  )
}
