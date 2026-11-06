// components/practice/practice-header.tsx
'use client'

import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PracticeHeaderProps {
  currentExpression: string
  currentIndex: number
  isFocusMode: boolean
  onToggleFocus: () => void
  total: number
}

export default function PracticeHeader({
  currentIndex,
  total,
  currentExpression,
  isFocusMode,
  onToggleFocus,
}: PracticeHeaderProps) {
  const progressPercent = Math.round((currentIndex / total) * 100)

  return (
    <section className="mx-auto w-full max-w-4xl space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#15102a]">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#551EE7]" />
          <span className="font-bold text-xs text-zinc-600 uppercase tracking-wider dark:text-zinc-400">
            Sessão Ativa • Active Recall
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            className="h-8 rounded-full border-zinc-200 text-xs dark:border-white/10 dark:bg-zinc-900"
            onClick={onToggleFocus}
            size="sm"
            variant="outline"
          >
            <Sparkles className="mr-1 size-3.5 text-[#551EE7]" />
            {isFocusMode ? 'Desativar Foco' : 'Modo Foco Ativo'}
          </Button>
          <span className="rounded-full bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
            ⌘ + Enter para submeter
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
          Chunk <span className="text-[#551EE7]">{currentIndex + 1}</span> de{' '}
          {total}{' '}
          <span className="font-normal text-zinc-500">
            “{currentExpression}”
          </span>
        </h2>
        <span className="font-semibold text-xs text-zinc-500">
          {progressPercent}% concluído
        </span>
      </div>

      {/* Barra de Progresso */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
        <div
          className="h-full rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  )
}
