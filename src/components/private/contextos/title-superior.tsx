import { Ear } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TABS } from '@/types/contexto'

interface TitleSuperiorProps {
  onValueChange?: (value: string) => void
  value?: string
}

export default function TitleSuperior({ value }: TitleSuperiorProps) {
  // Encontra o índice da etapa ativa para calcular a porcentagem
  const currentIndex = TABS.findIndex((step) => step.value === value)
  // Calcula a porcentagem (se não encontrar, assume o primeiro passo)
  const progressPercentage =
    currentIndex >= 0
      ? ((currentIndex + 1) / TABS.length) * 100
      : (1 / TABS.length) * 100

  return (
    <section className="flex w-full flex-col gap-4 sm:gap-5">
      {/* Container Principal: Empilhado no Mobile, Lado a Lado no Desktop */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Bloco de Título e Badge */}
        <div className="w-full space-y-1.5 lg:max-w-xl">
          <div className="dark:text-primary-100 dark:bg-primary-600 dark:border-primary-500 bg-primary-200 border-primary-400 text-primary inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1">
            <Ear className="h-3 w-3 shrink-0" />
            <span className="text-[10px] font-bold tracking-[0.55px] sm:text-[11px]">
              ANCORAGEM COGNITIVA • SM-2
            </span>
          </div>

          <h1 className="font-heading text-xl font-bold tracking-tight sm:text-2xl dark:text-white">
            Criar Novo Contexto de Aprendizagem
          </h1>
        </div>

        {/* Lista de Abas/Etapas com Rolagem Suave no Mobile */}
        <div className="w-full pb-1 lg:w-auto lg:pb-0">
          <TabsList
          // className="flex h-auto w-full min-w-max items-center justify-start gap-1 border bg-white p-1 lg:w-auto lg:justify-center dark:bg-[#15102a]"
          >
            {TABS.map((step) => (
              <TabsTrigger
                className="group data-active:text-primary flex w-fit items-center gap-2 rounded-lg text-xs font-semibold transition-colors data-active:bg-[#E6DEFF] sm:text-sm md:px-3 dark:bg-transparent"
                key={step.value}
                value={step.value}
              >
                {/* Círculo com o Número da Etapa */}
                <div className="group-data-active:bg-primary flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors dark:bg-[#1f173d] dark:group-data-active:bg-white">
                  <span className="dark:group-data-active:text-primary text-[11px] font-bold text-zinc-400 group-data-active:text-white">
                    {step.id}
                  </span>
                </div>

                {/* Nome da Etapa (Oculto em telas extra pequenas para economizar espaço) */}
                <span className="hidden truncate sm:inline-block">
                  {step.label}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </div>

      {/* Barra de Progresso Responsiva */}
      <div className="w-full space-y-1">
        <Progress className="h-1.5 w-full sm:h-2" value={progressPercentage} />
      </div>
    </section>
  )
}
