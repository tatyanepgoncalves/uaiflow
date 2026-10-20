import { Compass } from 'lucide-react'
import type { UserContext } from '@/types/types'

interface ListEmptyProps {
  userContext: UserContext
}

export default function ListEmpty({ userContext }: ListEmptyProps) {
  return (
    <div className="flex h-70 w-full max-w-[1800px] flex-col items-center justify-center gap-2 rounded-3xl border border-zinc-700/60 bg-linear-to-r from-zinc-900 via-indigo-950/40 to-zinc-950 p-6 shadow-2xl sm:p-8">
      <Compass className="h-10 w-10 text-zinc-500" />
      <div className="text-center">
        <h3 className="font-bold text-lg text-white">
          Nenhum contexto criado
          {/* para Inglês ainda */}
        </h3>
        <p className="text-xs text-zinc-300">
          Crie seu primeiro contexto prático ou clique em "Sugerir Cenário com
          IA" para gerar situações instantâneas de trabalho e dia a dia.
        </p>
      </div>
    </div>
  )
}
