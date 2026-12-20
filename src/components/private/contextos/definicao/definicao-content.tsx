import { Sparkles } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { PRESET_CONTEXT_DEFINITIONS } from '@/hooks/contexts/criar-contexto/data'
import type { UserContextFlow } from '@/hooks/contexts/criar-contexto/use-user-context'
import { cn } from '@/lib/utils'

interface DefinicaoContentProps {
  flow: UserContextFlow
}

export default function DefinicaoContent({ flow }: DefinicaoContentProps) {
  const { definicaoFlow } = flow

  const {
    title,
    description,
    handleTitleChange,
    handleDescriptionChange,
    handlePresetClick,
  } = definicaoFlow

  return (
    <div className="space-y-4">
      <div className="border-border/80 bg-muted/30 space-y-2.5 rounded-md border p-3.5 sm:p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <div className="flex items-center gap-1.5 text-purple-700 dark:text-violet-300">
          <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="text-xs font-bold tracking-wide uppercase">
            Modelos rápidos para começar
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESET_CONTEXT_DEFINITIONS.map((preset) => {
            const isSelected =
              title.trim() === preset.title &&
              description.trim() === preset.description
            const visualSelected = isSelected
              ? 'border-purple-600/60 bg-purple-500/15 text-purple-950 shadow-2xs dark:border-violet-400/50 dark:bg-violet-500/25 dark:text-violet-100'
              : 'border-border/80 bg-card text-muted-foreground hover:text-foreground hover:border-purple-500/35 hover:bg-purple-500/8 dark:border-zinc-800/90 dark:hover:border-violet-400/35 dark:hover:bg-violet-500/12'

            return (
              <button
                aria-pressed={isSelected}
                className={cn(
                  'focus-visible:ring-ring cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all outline-none focus-visible:ring-2',
                  visualSelected
                )}
                data-preset-id={preset.id}
                key={preset.id}
                onClick={handlePresetClick}
                type="button"
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="space-y-2 md:col-span-6">
          <Label
            className="text-card-foreground text-xs font-semibold sm:text-sm"
            htmlFor="title"
          >
            Título de Contexto <span className="text-destructive">*</span>
          </Label>
          <Input
            className="border-border/80 rounded-xl text-sm"
            id="title"
            onChange={handleTitleChange}
            placeholder="Negociações Rápidas & Alinhamento com Time Australiano"
            required
            value={title}
          />
          <p className="text-muted-foreground text-xs leading-relaxed">
            Dê um título representativo da situação interpessoal ou profissional
            em que você aplicará os chunks.
          </p>
        </div>

        <div className="space-y-2 md:col-span-6">
          <Label
            className="text-card-foreground text-xs font-semibold sm:text-sm"
            htmlFor="description"
          >
            Descrição do Contexto <span className="text-destructive">*</span>
          </Label>
          <Textarea
            className="bg-background/80 border-border/80 min-h-10 resize-none rounded-xl text-sm leading-relaxed placeholder:text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:placeholder:text-sm"
            id="description"
            onChange={handleDescriptionChange}
            placeholder="Expressar discordância construtiva sem soar defensivo, participar ativamente de standups matinais..."
            required
            value={description}
          />
          <p className="text-muted-foreground text-xs leading-relaxed">
            Orienta a IA a calibrar termos idiomáticos com maior relevância
            sináptica.
          </p>
        </div>
      </div>
    </div>
  )
}
