import { Sparkles, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface BannerAutocompleteProps {
  description?: string
  handleAiAutocomplete: () => void
  isGenerating: boolean
}

export default function BannerAutocomplete({
  description = 'Preenche significado, contexto real e dica gramatical',
  isGenerating,
  handleAiAutocomplete,
}: BannerAutocompleteProps) {
  return (
    <div className="to-background flex flex-col justify-between gap-3.5 rounded-2xl border border-purple-500/25 bg-linear-to-br from-purple-500/12 via-violet-500/6 p-4 sm:flex-row sm:items-center dark:border-violet-400/25 dark:from-purple-950/50 dark:via-violet-950/25 dark:to-zinc-950">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-purple-600 to-violet-600 text-white shadow-xs">
          <Sparkles aria-hidden="true" className="size-4" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <h4 className="font-heading text-card-foreground text-xs font-bold sm:text-sm">
            Autocompletar com IA
          </h4>
          <p className="text-muted-foreground text-xs leading-snug">
            {description}
          </p>
        </div>
      </div>

      <Button
        className="h-10 w-full shrink-0 gap-2 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 transition hover:from-purple-700 hover:to-violet-700 active:scale-[0.99] sm:w-auto"
        disabled={isGenerating}
        nativeButton={false}
        onClick={handleAiAutocomplete}
        type="button"
      >
        <Wand2 aria-hidden="true" className="size-3.5 shrink-0" />
        <span>{isGenerating ? 'A gerar...' : 'Preencher com IA'}</span>
      </Button>
    </div>
  )
}
