'use client'

import { RefreshCw, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PracticeError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-950/40 dark:bg-[#15102a]">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-red-50 text-red-500 dark:bg-red-950/30">
        <WifiOff className="size-8" />
      </div>

      <div className="space-y-2">
        <h2 className="font-bold font-serif text-2xl text-zinc-900 dark:text-white">
          Não conseguimos sincronizar seus chunks de hoje
        </h2>
        <p className="mx-auto max-w-md text-sm text-zinc-500 dark:text-zinc-400">
          Houve uma interrupção momentânea no motor neural SM-2. Seu progresso
          local e histórico permanecem intactos.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-4 text-left font-mono text-red-600 text-xs dark:border-white/5 dark:bg-zinc-950/50 dark:text-red-400">
        <p>
          NETWORK_SYNC_TIMEOUT • Falha ao consultar{' '}
          <span className="underline">
            cluster-br.uai-flow.io/api/chunks/daily
          </span>
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button
          className="h-11 w-full rounded-full bg-[#551EE7] px-6 font-semibold text-white hover:bg-[#4412c9] sm:w-auto"
          onClick={onRetry}
        >
          <RefreshCw className="mr-2 size-4" />
          Tentar Novamente Agora
        </Button>
      </div>
    </div>
  )
}
