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
    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-purple-200 bg-purple-50/60 p-3.5 sm:flex-row sm:items-center dark:border-[#7A52FF]/30 dark:bg-[#1E1538]">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#551EE7] text-white">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <h4 className="font-heading text-xs font-bold text-zinc-900 dark:text-white">
            Autocompletar com IA
          </h4>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            {description}
          </p>
        </div>
      </div>

      <Button
        className="h-10 bg-linear-to-r from-purple-600 via-violet-600 to-indigo-600 shadow-lg shadow-purple-600/40 hover:shadow-purple-600/60"
        // className="h-9 rounded-xl  from-[#8557FF] to-[#6E44FF] px-4 text-xs font-semibold text-whiteshadow-[#6E44FF]/25 hover:opacity-90 active:scale-95 disabled:opacity-50"
        disabled={isGenerating}
        onClick={handleAiAutocomplete}
        type="button"
      >
        <Wand2 className="mr-1.5 h-3.5 w-3.5" />
        {isGenerating ? 'A gerar...' : 'Preencher com IA'}
      </Button>
    </div>
  )
}
