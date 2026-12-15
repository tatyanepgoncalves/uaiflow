import { Check, Sparkles } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { TABS } from '@/types/contexto'

interface TitleSuperiorProps {
  isStepAccessible?: (value: string) => boolean
  onValueChange?: (value: string) => void
  stepCompletion?: Record<string, boolean>
  value?: string
}

export default function TitleSuperior({
  isStepAccessible,
  stepCompletion,
  value,
}: TitleSuperiorProps) {
  const currentIndex = TABS.findIndex((step) => step.value === value)
  const activeStepNumber = currentIndex >= 0 ? currentIndex + 1 : 1
  const completedCount = TABS.filter(
    (step) => stepCompletion?.[step.value]
  ).length
  const progressPercentage = Math.max(
    (activeStepNumber / TABS.length) * 100,
    (completedCount / TABS.length) * 100
  )

  return (
    <section className="border-border/90 bg-card relative flex w-full flex-col gap-4 overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-6 dark:border-zinc-800/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div className="min-w-0 space-y-1.5 lg:max-w-xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-[11px] font-bold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
            <Sparkles aria-hidden="true" className="size-3 shrink-0" />
            <span>
              Etapa {activeStepNumber} de {TABS.length}
            </span>
          </div>

          <h1 className="font-heading text-card-foreground text-xl font-extrabold tracking-tight text-balance sm:text-2xl lg:text-3xl">
            Criar Novo{' '}
            <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
              Contexto de Aprendizagem
            </span>
          </h1>
        </div>

        <div className="w-full overflow-x-auto pb-1 lg:w-auto lg:overflow-visible lg:pb-0">
          <TabsList className="border-border/80 bg-muted/65 text-card-foreground flex w-full min-w-max items-center justify-start gap-1.5 rounded-2xl border p-1.5 lg:w-auto lg:justify-center dark:border-zinc-800/80 dark:bg-zinc-900/70">
            {TABS.map((step) => {
              const isActive = step.value === value
              const isCompleted = Boolean(stepCompletion?.[step.value])
              const accessible = isStepAccessible
                ? isStepAccessible(step.value)
                : true

              const completeVisual = isCompleted
                ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-800 hover:bg-emerald-500/18 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200'
                : 'text-muted-foreground hover:text-foreground border-transparent bg-transparent'

              const completeTextVisual = isCompleted
                ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-emerald-950'
                : 'bg-background text-muted-foreground border-border/70 border group-hover:border-purple-500/35 group-hover:text-purple-800 dark:bg-zinc-800 dark:group-hover:text-violet-200'

              return (
                <TabsTrigger
                  className={cn(
                    'group flex w-fit items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm',
                    accessible
                      ? 'cursor-pointer'
                      : 'cursor-not-allowed opacity-50',
                    isActive
                      ? 'border-purple-600/30 bg-linear-to-r from-purple-600 to-violet-600 text-white shadow-2xs'
                      : completeVisual
                  )}
                  disabled={!accessible}
                  key={step.value}
                  value={step.value}
                >
                  <span
                    className={cn(
                      'flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors',
                      isActive ? 'bg-white/20 text-white' : completeTextVisual
                    )}
                  >
                    {isCompleted ? (
                      <Check aria-hidden="true" className="size-3 stroke-3" />
                    ) : (
                      step.id
                    )}
                  </span>

                  <span className="hidden truncate sm:inline-block">
                    {step.label}
                  </span>
                </TabsTrigger>
              )
            })}
          </TabsList>
        </div>
      </div>

      <div className="relative w-full">
        <Progress
          className="bg-muted h-2 w-full rounded-full *:data-[slot=progress-indicator]:bg-linear-to-r *:data-[slot=progress-indicator]:from-purple-600 *:data-[slot=progress-indicator]:to-violet-500 dark:bg-zinc-900"
          value={progressPercentage}
        />
      </div>
    </section>
  )
}
