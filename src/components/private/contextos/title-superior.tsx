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
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E6DEFF] px-2.5 py-1 text-[#551EE7] dark:border dark:border-[#6E44FF]/30 dark:bg-[#6E44FF]/20 dark:text-[#8054ff]">
            <Ear className="h-3 w-3 shrink-0" />
            <span className="font-bold text-[10px] tracking-[0.55px] sm:text-[11px]">
              ANCORAGEM COGNITIVA • SM-2
            </span>
          </div>

          <h1 className="font-bold font-heading text-xl tracking-tight sm:text-2xl dark:text-white">
            Criar Novo Contexto de Aprendizagem
          </h1>
        </div>

        {/* Lista de Abas/Etapas com Rolagem Suave no Mobile */}
        <div className="w-full pb-1 lg:w-auto lg:pb-0">
          <TabsList className="flex h-auto w-full min-w-max items-center justify-start gap-1 border bg-white p-1 lg:w-auto lg:justify-center dark:bg-[#15102a]">
            {TABS.map((step) => (
              <TabsTrigger
                className="group flex w-fit items-center gap-2 rounded-lg font-semibold text-xs transition-colors data-active:bg-[#E6DEFF] data-active:text-[#551EE7] sm:text-sm md:px-3 dark:bg-transparent"
                key={step.value}
                value={step.value}
              >
                {/* Círculo com o Número da Etapa */}
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors group-data-active:bg-[#551EE7] dark:bg-[#1f173d] dark:group-data-active:bg-white">
                  <span className="font-bold text-[11px] text-zinc-400 group-data-active:text-white dark:group-data-active:text-[#551EE7]">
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
