import { Loader2 } from 'lucide-react'

export default function LoadingCorrection() {
  return (
    <div
      className="text-description-primary flex items-center justify-center gap-2 py-6 text-sm"
      role="status"
    >
      <Loader2
        aria-hidden="true"
        className="size-4 animate-spin motion-reduce:animate-none"
      />
      <span>Buscando detalhes da correção...</span>
    </div>
  )
}
