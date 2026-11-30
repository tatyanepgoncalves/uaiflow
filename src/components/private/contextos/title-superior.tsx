import { Ear } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TABS } from '@/types/contexto'

interface TitleSuperiorProps {
  onValueChange?: (value: string) => void
  value?: string
}

export default function TitleSuperior({ value }: TitleSuperiorProps) {
  const currentIndex = TABS.findIndex((step) => step.value === value)
  const progressPercentage =
    currentIndex >= 0
      ? ((currentIndex + 1) / TABS.length) * 100
      : (1 / TABS.length) * 100

  return (
    <section className="flex w-full flex-col gap-4 sm:gap-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Badge + título */}
        <div className="w-full space-y-2 lg:max-w-xl">
          <div className="bg-primary-100 border-primary-300 text-primary-700 dark:bg-secondary-600/50 dark:border-secondary-400 dark:text-secondary-100 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1">
            <Ear className="size-3 shrink-0" />
            <span className="text-[10px] font-bold tracking-[0.55px] sm:text-[11px]">
              ANCORAGEM COGNITIVA • SM-2
            </span>
          </div>

          <h1 className="font-heading text-heading-primary text-2xl font-bold tracking-tight sm:text-3xl">
            Criar Novo Contexto de Aprendizagem
          </h1>
        </div>

        {/* Abas */}
        <div className="w-full overflow-x-auto pb-1 lg:w-auto lg:overflow-visible lg:pb-0">
          <TabsList className="bg-card text-card-foreground border-border dark:border-outline-variant/40 flex w-full min-w-max items-center justify-start gap-1 rounded-xl border shadow-sm lg:w-auto lg:justify-center">
            {TABS.map((step) => (
              <TabsTrigger
                className="group text-muted-foreground hover:text-foreground data-active:bg-primary-100 data-active:border-primary-300 data-active:text-primary-700 dark:data-active:bg-secondary-600/50 dark:data-active:border-secondary-400 dark:data-active:text-secondary-100 flex w-fit items-center gap-2 rounded-lg border border-transparent bg-transparent text-xs font-semibold transition-colors sm:text-sm md:px-3 dark:bg-transparent"
                key={step.value}
                value={step.value}
              >
                {/* Círculo numerado */}
                <div className="bg-muted text-muted-foreground group-data-active:bg-primary-700 dark:bg-surface-container-high dark:group-data-active:bg-secondary-400 dark:group-data-active:text-secondary-950 flex size-5 shrink-0 items-center justify-center rounded-full transition-colors group-data-active:text-white">
                  <span className="text-[11px] font-bold">{step.id}</span>
                </div>

                <span className="hidden truncate sm:inline-block">
                  {step.label}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </div>

      {/* Progresso */}
      <div className="w-full">
        <Progress
          className="bg-surface-container-high h-1.5 w-full *:data-[slot=progress-indicator]:bg-(image:--gradient-brand) sm:h-2"
          value={progressPercentage}
        />
      </div>
    </section>
  )
}
