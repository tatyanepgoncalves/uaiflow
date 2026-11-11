// chunk-meaning.tsx
import { Briefcase, Lightbulb } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { Textarea } from '@/components/ui/textarea'

interface ChunkMeaningProps {
  isEditing: boolean
  isUpdating: boolean
  meaning: string[]
  onMeaningChange: (meaning: string) => void
  onUsageContextChange: (usageContext: string) => void
  usageContext: string | null
}

export default function ChunkMeaning({
  isEditing,
  isUpdating,
  meaning,
  onMeaningChange,
  onUsageContextChange,
  usageContext,
}: ChunkMeaningProps) {
  function handleMeaningChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onMeaningChange(event.target.value)
  }

  function handleUsageContextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onUsageContextChange(event.target.value)
  }

  return (
    <section className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-white/5 dark:bg-zinc-950">
      <div className="flex items-center gap-2.5 text-[#551ee7] dark:text-[#B892FF]">
        <Lightbulb className="size-5 shrink-0" strokeWidth={2.5} />
        <p className="font-semibold text-sm tracking-[0.24px]">
          Significado Essencial & Nuance Cognitiva
        </p>
      </div>
      {isEditing ? (
        <Textarea
          aria-label="Significado Essencial"
          className="border-zinc-100 bg-white font-medium text-base text-zinc-950 md:text-lg dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-50"
          disabled={isUpdating}
          onChange={handleMeaningChange}
          required
          value={meaning}
        />
      ) : (
        <p className="font-medium text-base text-zinc-950 md:text-lg dark:text-zinc-50">
          {meaning}
        </p>
      )}

      {/* Caixa de Uso Corporativo (Sempre visível, mas condicional na edição) */}
      <div className="flex gap-3 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 dark:border-white/5 dark:bg-zinc-900">
        <Briefcase className="size-5 shrink-0 text-[#8c3354] dark:text-[#e06b94]" />

        {isEditing ? (
          <div className="min-w-0 flex-1 space-y-1.5">
            <label
              className="font-bold text-xs text-zinc-900 dark:text-zinc-50"
              htmlFor="chunk-usage-context"
            >
              Uso Corporativo
            </label>
            <Textarea
              aria-label="Contexto Profissional"
              className="text-sm text-zinc-600 dark:text-zinc-300"
              disabled={isUpdating}
              id="chunk-usage-context"
              onChange={handleUsageContextChange}
              placeholder="Descreva o uso deste chunk no contexto profissional (opcional)"
              value={usageContext ?? ''}
            />
          </div>
        ) : (
          <p className="text-sm text-zinc-600 md:text-md dark:text-zinc-300">
            <strong className="font-bold text-zinc-900 dark:text-zinc-50">
              Uso corporativo:
            </strong>{' '}
            {usageContext ||
              'Sem detalhes do chunk dentro do contexto profissional adicionado.'}
          </p>
        )}
      </div>
    </section>
  )
}
