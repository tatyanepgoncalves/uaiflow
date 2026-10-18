import { SlidersHorizontal } from 'lucide-react'
import { useCallback } from 'react'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'

interface RightColumnProps {
  activationMode: 'incubation' | 'active'
  dailyGoalChunks: number
  setActivationMode: (mode: 'incubation' | 'active') => void
  setDailyGoalChunks: (chunks: number) => void
}

export default function RightColumn({
  activationMode,
  setActivationMode,
  dailyGoalChunks,
  setDailyGoalChunks,
}: RightColumnProps) {
  const handleActivationModeChange = useCallback(
    (value: string) => setActivationMode(value as 'incubation' | 'active'),
    [setActivationMode]
  )

  const handleDailyGoalChange = useCallback(
    (value: number | readonly number[]) => {
      const chunks = typeof value === 'number' ? value : value[0]
      if (chunks !== undefined) {
        setDailyGoalChunks(chunks)
      }
    },
    [setDailyGoalChunks]
  )

  return (
    <section className="flex w-full flex-col justify-between space-y-4 rounded-xl bg-white p-4 shadow-md sm:p-5 lg:col-span-12 lg:col-start-9 dark:border dark:border-[#b892ff]/15 dark:bg-[#15102a]">
      {/* Cabeçalho */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#551ee7] dark:text-[#6e44ff]" />
            <h2 className="font-semibold text-[#1c192a] text-base sm:text-lg dark:text-zinc-100">
              Ritmo Sináptico & Daily Flow
            </h2>
          </div>

          <div className="w-fit rounded-full bg-[#edbcff]/60 px-2.5 py-0.5 text-[#552f97] dark:border dark:border-[#6e44ff] dark:bg-[#6e44ff]/20 dark:text-[#b79cff]">
            <p className="font-bold text-[10px]">Calibração</p>
          </div>
        </div>

        <p className="text-[#6b6684] text-xs leading-relaxed sm:text-sm">
          Defina como estes novos chunks influenciam o algoritmo de repetição
          espaçada SM-2.
        </p>
      </div>

      {/* Radio Group com controle de estado ativo e clique na div do card */}
      <RadioGroup
        className="space-y-2.5"
        onValueChange={handleActivationModeChange}
        value={activationMode}
      >
        {/* Card 1: Modo Incubação */}
        <Label
          className={cn(
            'group relative flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200',
            activationMode === 'incubation'
              ? 'border-[#551ee7] bg-[#f7f1ff] shadow-indigo-500/10 shadow-md dark:border-[#6e44ff] dark:bg-[#1f173d]/90'
              : 'border-[#eae6f8] bg-[#faf9fd] hover:border-[#d8d2f0] hover:bg-[#f0eefd] dark:border-[#b892ff]/15 dark:bg-[#1b1435] dark:hover:bg-[#221945]'
          )}
          htmlFor="r1"
        >
          <RadioGroupItem className="mt-0.5" id="r1" value="incubation" />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="cursor-pointer font-bold text-[#1C192A] text-xs sm:text-sm dark:text-zinc-100">
                Modo Incubação
              </span>
              <div className="rounded-full bg-[#e6deff] px-2 py-0.5 font-bold text-[#1c0062] text-[9px] uppercase dark:bg-primary-hover dark:text-destructive-foreground">
                Recomendado
              </div>
            </div>
            <p className="text-[#484456] text-[11px] leading-snug dark:text-zinc-400">
              Os chunks ficam no acervo sem sobrecarregar sua fila de hoje até
              que você decida ativá-los.
            </p>
          </div>
        </Label>

        {/* Card 2: Ativar Imediatamente */}
        <Label
          className={cn(
            'group relative flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all duration-200',
            activationMode === 'active'
              ? 'border-[#551ee7] bg-[#f7f1ff] shadow-indigo-500/10 shadow-md dark:border-[#6e44ff] dark:bg-[#1f173d]/90'
              : 'border-[#eae6f8] bg-[#faf9fd] hover:border-[#d8d2f0] hover:bg-[#f0eefd] dark:border-[#b892ff]/15 dark:bg-[#1b1435] dark:hover:bg-[#221945]'
          )}
          htmlFor="r2"
        >
          <RadioGroupItem className="mt-0.5" id="r2" value="active" />
          <div className="space-y-1">
            <span className="cursor-pointer font-bold text-[#1C192A] text-xs sm:text-sm dark:text-zinc-100">
              Ativar Imediatamente
            </span>
            <p className="text-[#484456] text-[11px] leading-snug dark:text-zinc-400">
              Aloca 30% da sua cota matinal a este contexto a partir de amanhã.
            </p>
          </div>
        </Label>
      </RadioGroup>

      <div className="space-y-4">
        <Separator className="bg-zinc-100 dark:bg-zinc-700" />

        {/* Dose Diária Recomendada com Slider */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#1c192a] text-xs sm:text-sm dark:text-zinc-200">
              Dose Diária Recomendada
            </h2>
            <span className="font-bold text-[#551ee7] text-xs sm:text-sm dark:text-nav-link-active">
              {dailyGoalChunks} chunks por dia
            </span>
          </div>

          <Slider
            className="py-2"
            max={100}
            min={1}
            onValueChange={handleDailyGoalChange}
            step={1}
            value={[dailyGoalChunks]}
          />
        </div>
      </div>
    </section>
  )
}
