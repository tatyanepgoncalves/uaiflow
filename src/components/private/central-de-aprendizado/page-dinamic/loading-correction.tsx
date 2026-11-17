import { Loader2 } from 'lucide-react'

export default function LoadingCorrection() {
  return (
     <div className="flex items-center justify-center gap-2 py-6 text-description animate-pulse">
      <Loader2 className="size-4 text-description-primary animate-spin" />
      <span>Buscando detalhes da correção...</span>
    </div>
  )
}
