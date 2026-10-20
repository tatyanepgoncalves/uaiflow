import { Flame, Minus, Plus } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { cn } from '@/lib/utils'

interface ChunksProps {
  dailyGoalChunks: number
  handleDecreaseGoal?: () => void
  handleGoalInputChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleIncreaseGoal?: () => void
  handleSelectPresetGoal: (goal: number) => void
}

const goalPresets = [5, 10, 15, 20, 30]

export default function Chunks({
  dailyGoalChunks,
  handleDecreaseGoal,
  handleIncreaseGoal,
  handleSelectPresetGoal,
  handleGoalInputChange,
}: ChunksProps) {
  const [goalInputValue, setGoalInputValue] = useState(String(dailyGoalChunks))
  const presetHandlers = useMemo(
    () => goalPresets.map((preset) => () => handleSelectPresetGoal(preset)),
    [handleSelectPresetGoal]
  )

  useEffect(() => {
    setGoalInputValue(String(dailyGoalChunks))
  }, [dailyGoalChunks])

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setGoalInputValue(event.target.value)
      handleGoalInputChange?.(event)
    },
    [handleGoalInputChange]
  )

  return (
    <section className="space-y-3 lg:col-span-12 lg:col-start-1 lg:row-start-2">
      {/* Cabeçalho da Seção */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="font-bold text-[#551EE7] text-xs dark:text-[#a388ff]">
            8
          </span>
        </div>
        <div>
          <h3 className="font-bold font-heading text-base text-zinc-900 sm:text-lg dark:text-zinc-100">
            Qual é a sua meta diária de Chunks?
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Defina quantos blocos lexicais você pretende praticar diariamente.
          </p>
        </div>
      </div>

      {/* Caixa Principal */}
      <div className="flex flex-col items-stretch gap-4 rounded-2xl border border-zinc-200 bg-white/80 p-3.5 shadow-xs sm:p-4 md:flex-row md:items-center dark:border-zinc-800 dark:bg-zinc-900/60">
        {/* Contador com Input Direto */}
        <div className="flex w-full items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2 sm:justify-center md:w-auto dark:border-zinc-800 dark:bg-zinc-950">
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-all hover:bg-zinc-100 active:scale-95 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white"
            disabled={dailyGoalChunks <= 1}
            onClick={handleDecreaseGoal}
            type="button"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5 px-2">
            <Flame className="h-5 w-5 shrink-0 fill-amber-500/20 text-amber-500" />

            {/* Input Numérico Integrado */}
            <input
              className="w-12 bg-transparent text-center font-black text-lg text-zinc-900 [appearance:textfield] focus:outline-none sm:text-xl dark:text-white [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              max={100}
              min={1}
              onChange={handleInputChange}
              type="number"
              value={goalInputValue}
            />

            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              / dia
            </span>
          </div>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-all hover:bg-zinc-100 active:scale-95 disabled:opacity-40 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white"
            disabled={dailyGoalChunks >= 100}
            onClick={handleIncreaseGoal}
            type="button"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Botões de Atalhos / Presets */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="mr-1 w-full text-xs text-zinc-500 sm:w-auto dark:text-zinc-400">
            Atalhos:
          </span>
          {goalPresets.map((preset, index) => {
            const isSelected = dailyGoalChunks === preset
            return (
              <button
                className={cn(
                  'flex-1 rounded-xl border px-3.5 py-2 text-center font-semibold text-xs transition-all sm:flex-initial',
                  isSelected
                    ? 'border-[#7A52FF]/50 bg-[#7A52FF]/15 text-[#7A52FF] shadow-xs dark:border-[#7A52FF] dark:bg-[#7A52FF]/25 dark:text-[#D4BBFF]'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-800/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                )}
                key={preset}
                onClick={presetHandlers[index]}
                type="button"
              >
                {preset} chunks
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
