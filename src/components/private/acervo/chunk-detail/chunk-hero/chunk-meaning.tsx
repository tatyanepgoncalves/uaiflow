import { Briefcase } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useId } from 'react'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const fieldClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 rounded-xl'

interface ChunkMeaningProps {
  isEditing: boolean
  isUpdating: boolean
  meaning: string | string[]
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
  const id = useId()
  const meaningText = Array.isArray(meaning) ? meaning.join('\n') : meaning

  function handleMeaningChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onMeaningChange(event.target.value)
  }

  function handleUsageContextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onUsageContextChange(event.target.value)
  }

  return (
    <section
      aria-label="Significado e uso"
      className="border-border/90 bg-card space-y-4 rounded-3xl border p-5 shadow-2xs sm:p-6 dark:border-zinc-800/90"
    >
      {isEditing ? (
        <div className="space-y-1.5">
          <Label
            className="text-foreground text-xs font-semibold"
            htmlFor={`${id}-meaning`}
          >
            Significado essencial
          </Label>
          <Textarea
            className={`${fieldClass} min-h-24 resize-none text-sm sm:text-base`}
            disabled={isUpdating}
            id={`${id}-meaning`}
            onChange={handleMeaningChange}
            required
            value={meaningText}
          />
        </div>
      ) : (
        <p className="text-card-foreground text-sm leading-relaxed font-semibold whitespace-pre-wrap sm:text-base">
          {meaningText}
        </p>
      )}

      {isEditing ? (
        <div className="space-y-1.5">
          <Label
            className="text-foreground text-xs font-semibold"
            htmlFor={`${id}-usage`}
          >
            Uso corporativo
          </Label>
          <Textarea
            className={`${fieldClass} min-h-20 resize-none text-xs sm:text-sm`}
            disabled={isUpdating}
            id={`${id}-usage`}
            onChange={handleUsageContextChange}
            placeholder="Descreva o uso deste chunk no contexto profissional (opcional)"
            value={usageContext ?? ''}
          />
        </div>
      ) : (
        <div className="border-border/80 bg-muted/45 flex items-start gap-3 rounded-2xl border p-4 dark:bg-zinc-900/55">
          <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-purple-500/25 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
            <Briefcase aria-hidden="true" className="size-4" />
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
            <strong className="text-card-foreground font-semibold">
              Uso corporativo:
            </strong>{' '}
            {usageContext || 'Nenhum detalhe de uso profissional cadastrado.'}
          </p>
        </div>
      )}
    </section>
  )
}
