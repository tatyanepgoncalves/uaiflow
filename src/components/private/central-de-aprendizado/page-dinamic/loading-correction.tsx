import { Loader2 } from 'lucide-react'

export default function LoadingCorrection() {
  return (
    <div className="text-description flex animate-pulse items-center justify-center gap-2 py-6">
      <Loader2 className="text-description-primary size-4 animate-spin" />
      <span>Buscando detalhes da correção...</span>
    </div>
  )
}
