import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="bg-background text-foreground flex h-screen w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="text-primary h-8 w-8 animate-spin" />
        <p className="text-sm font-medium text-zinc-400">Carregando...</p>
      </div>
    </div>
  )
}
