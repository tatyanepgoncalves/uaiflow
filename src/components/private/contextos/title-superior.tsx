import { Ear } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'
import { steps } from '@/types/contexto'

interface TitleSuperiorProps {
  onValueChange?: (value: string) => void
  value?: string
}

export default function TitleSuperior({ value }: TitleSuperiorProps) {
  // Encontra o índice da etapa ativa para calcular a porcentagem
  const currentIndex = steps.findIndex((step) => step.value === value)
  // Calcula a porcentagem (se não encontrar, assume 0 ou o primeiro passo)
  const progressPercentage =
    currentIndex >= 0
      ? ((currentIndex + 1) / steps.length) * 100
      : (1 / steps.length) * 100

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="w-full max-w-200 space-y-2">
          <div className="flex w-fit items-center gap-1.5 rounded-full bg-[#E6DEFF] px-2.5 py-1 text-[#551EE7] dark:border dark:border-[#6E44FF]/30 dark:bg-[#6E44FF]/20 dark:text-[#8054ff]">
            <Ear className="h-3 w-3 shrink-0" />
            <span className="font-bold text-[11px] tracking-[0.55px]">
              ANCORAGEM COGNITIVA • SM-2
            </span>
          </div>
          <h1 className="font-bold font-heading text-2xl tracking-[-0.6px] dark:text-white">
            Criar Novo Contexto de Aprendizagem
          </h1>
        </div>

        <TabsList className="w-full max-w-300 border bg-white dark:bg-[#15102a]">
          {steps.map((step) => (
            <TabsTrigger
              className="group gap-1 px-3 font-semibold text-sm data-active:bg-[#E6DEFF] data-active:text-[#551EE7] dark:bg-transparent"
              key={step.value}
              value={step.value}
            >
              <div className="flex h-5 w-5 items-center justify-center rounded-full transition-colors group-data-active:bg-[#551EE7] dark:bg-[#1f173d] dark:group-data-active:bg-white">
                <p className="font-bold text-xs text-zinc-300 group-data-active:text-white dark:group-data-active:text-[#551EE7]">
                  {step.id}
                </p>
              </div>
              <p className="truncate">{step.label}</p>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Barra de Progresso */}
      <div className="w-full space-y-1">
        <Progress className="h-2 w-full" value={progressPercentage} />
      </div>
    </section>
  )
}
