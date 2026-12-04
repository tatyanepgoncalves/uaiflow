import { Flame, Minus, Plus } from 'lucide-react'
import type { ChangeEvent, FocusEvent, MouseEvent } from 'react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { UserContextFlow } from '../hooks/use-user-context'
import { clampGoal, GOAL_PRESETS, MAX_GOAL, MIN_GOAL } from './clamp-goal'

type ActivationMode = 'incubation' | 'active'

const ACTIVATION_MODES: {
  badge?: string
  description: string
  title: string
  value: ActivationMode
}[] = [
  {
    value: 'incubation',
    title: 'Modo Incubação',
    badge: 'Recomendado',
    description:
      'Os chunks ficam no acervo sem sobrecarregar sua fila de hoje até que você decida ativá-los.',
  },
  {
    value: 'active',
    title: 'Ativar Imediatamente',
    description:
      'Aloca 30% da sua cota matinal a este contexto a partir de amanhã.',
  },
]

interface RitmoSectionProps {
  flow: UserContextFlow
}

export default function RitmoSection({ flow }: RitmoSectionProps) {
  const {
    dailyGoalChunks,
    handleDecreaseGoal,
    handleIncreaseGoal,
    handleSelectPresetGoal,
    setDailyGoalChunks,
  } = flow.chunksFlow
  const { activationMode, setActivationMode } = flow

  // Texto local, para permitir apagar o campo ao digitar
  const [goalInput, setGoalInput] = useState(String(dailyGoalChunks))

  useEffect(() => {
    setGoalInput(String(dailyGoalChunks))
  }, [dailyGoalChunks])

  function handleGoalChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.currentTarget.value
    setGoalInput(raw)

    const parsed = Number(raw)
    if (raw !== '' && parsed >= MIN_GOAL && parsed <= MAX_GOAL) {
      setDailyGoalChunks(Math.round(parsed))
    }
  }

  // Ao sair do campo, corrige valores vazios ou fora do intervalo
  function handleGoalBlur(event: FocusEvent<HTMLInputElement>) {
    const parsed = Number(event.currentTarget.value)
    const next = Number.isNaN(parsed) ? dailyGoalChunks : clampGoal(parsed)
    setDailyGoalChunks(next)
    setGoalInput(String(next))
  }

  function handlePreset(event: MouseEvent<HTMLButtonElement>) {
    handleSelectPresetGoal(Number(event.currentTarget.value))
  }

  function handleModeChange(event: ChangeEvent<HTMLInputElement>) {
    setActivationMode(event.currentTarget.value as ActivationMode)
  }

  return (
    <section className="grid items-start gap-10 md:grid-cols-2">
      {/* Meta diária */}
      <div className="flex flex-col items-center justify-center space-y-4 p-4 md:p-5">
        <div className="w-full space-y-1">
          <h3 className="text-heading-primary font-semibold">
            Meta diária de Chunks
          </h3>
          <p className="text-description-primary text-sm">
            Defina quantos blocos lexicais você pretende praticar por dia.
          </p>
        </div>

        {/* Contador */}
        <div className="bg-muted border-border dark:border-outline-variant/40 flex w-full max-w-80 items-center justify-between gap-2 rounded-xl border p-2">
          <button
            aria-label="Diminuir meta diária"
            className="bg-card border-border text-heading-primary hover:bg-surface-container-low dark:border-outline-variant/40 flex size-10 items-center justify-center rounded-lg border transition-colors active:scale-95 disabled:opacity-40"
            disabled={dailyGoalChunks <= MIN_GOAL}
            onClick={handleDecreaseGoal}
            type="button"
          >
            <Minus className="size-4" />
          </button>

          <div className="flex items-center justify-center gap-1.5">
            <Flame
              aria-hidden="true"
              className="text-warning fill-warning/20 size-5 shrink-0"
            />
            <input
              aria-label="Meta diária de chunks"
              className="text-heading-primary w-14 [appearance:textfield] bg-transparent text-center text-xl font-black focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              inputMode="numeric"
              max={MAX_GOAL}
              min={MIN_GOAL}
              onBlur={handleGoalBlur}
              onChange={handleGoalChange}
              type="number"
              value={goalInput}
            />
            <span className="text-description-primary text-xs">/ dia</span>
          </div>

          <button
            aria-label="Aumentar meta diária"
            className="bg-card border-border text-heading-primary hover:bg-surface-container-low dark:border-outline-variant/40 flex size-10 items-center justify-center rounded-lg border transition-colors active:scale-95 disabled:opacity-40"
            disabled={dailyGoalChunks >= MAX_GOAL}
            onClick={handleIncreaseGoal}
            type="button"
          >
            <Plus className="size-4" />
          </button>
        </div>

        {/* Atalhos */}
        <div className="w-full space-y-2">
          <span className="text-description-primary text-xs">Atalhos</span>
          <div className="flex flex-wrap gap-2">
            {GOAL_PRESETS.map((preset) => {
              const isSelected = dailyGoalChunks === preset

              return (
                <button
                  aria-pressed={isSelected}
                  className={cn(
                    'focus-visible:ring-ring/50 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none',
                    isSelected
                      ? 'border-primary-500 bg-primary-100 text-primary-800 dark:border-secondary-400 dark:bg-secondary-600/30 dark:text-secondary-100'
                      : 'bg-card border-border text-description-primary hover:border-primary-300 hover:bg-surface-container-low dark:border-outline-variant/40 dark:hover:border-secondary-400/60'
                  )}
                  key={preset}
                  onClick={handlePreset}
                  type="button"
                  value={preset}
                >
                  {preset} chunks
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Modo de ativação */}
      <div className="space-y-4 p-4 md:p-5">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-heading-primary font-semibold">
              Ritmo Sináptico & Daily Flow
            </h3>
            <span className="bg-tertiary-100 text-tertiary-700 border-tertiary-300 dark:bg-tertiary-950/40 dark:text-tertiary-400 dark:border-tertiary-500/40 shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold">
              Calibração
            </span>
          </div>
          <p className="text-description-primary text-sm">
            Defina como estes novos chunks influenciam o algoritmo de repetição
            espaçada SM-2.
          </p>
        </div>

        <div
          aria-label="Modo de ativação"
          className="space-y-3"
          role="radiogroup"
        >
          {ACTIVATION_MODES.map((mode) => (
            <label
              className="bg-card border-border has-checked:border-primary-500 has-checked:bg-primary-100 dark:border-outline-variant/40 dark:has-checked:border-secondary-400 dark:has-checked:bg-secondary-600/30 has-focus-visible:ring-ring/50 flex cursor-pointer items-start gap-3 rounded-xl border p-3 shadow-sm transition-colors has-focus-visible:ring-2"
              key={mode.value}
            >
              <input
                checked={activationMode === mode.value}
                className="peer sr-only"
                name="activation-mode"
                onChange={handleModeChange}
                type="radio"
                value={mode.value}
              />

              {/* Indicador do radio */}
              <span className="bg-surface-container-high peer-checked:border-primary-700 dark:peer-checked:border-secondary-400 mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-transparent transition-colors peer-checked:[&>span]:scale-100">
                <span className="bg-primary-700 dark:bg-secondary-400 size-2.5 scale-0 rounded-full transition-transform" />
              </span>

              <span className="min-w-0 flex-1 space-y-0.5">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-heading-primary text-sm font-semibold">
                    {mode.title}
                  </span>
                  {mode.badge ? (
                    <span className="bg-primary-200 text-primary-950 dark:bg-primary-hover dark:text-primary-foreground rounded-full px-2 py-0.5 text-[10px] font-bold uppercase">
                      {mode.badge}
                    </span>
                  ) : null}
                </span>
                <span className="text-description-primary block text-sm">
                  {mode.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </section>
  )
}
