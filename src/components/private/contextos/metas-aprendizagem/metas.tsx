'use client'

import { Check, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import BadgeOption from '../badge-option'

interface MetasProps {
  addCustomGoal: () => void
  allGoals: string[]
  customGoal: string
  favoriteGoals: string[]

  handleCustomGoalChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void

  toggleGoal: (goal: string) => void
}

export default function Metas({
  addCustomGoal,
  allGoals,
  customGoal,
  favoriteGoals,
  handleCustomGoalChange,
  handleKeyDown,

  toggleGoal,
}: MetasProps) {
  return (
    <section className="flex w-full flex-col gap-3 lg:col-span-8">
      {/* OBJETIVOS */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="text-xs font-bold text-[#551EE7] dark:text-[#a388ff]">
            7
          </span>
        </div>
        <div>
          <h3 className="font-heading text-base font-bold text-zinc-900 sm:text-lg dark:text-zinc-100">
            Qual é o seu principal objetivo ou motivo para aprender?
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Selecione ou digite as razões pelas quais você deseja dominar este
            idioma.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {allGoals.map((goal) => (
          <BadgeOption
            className="w-fit"
            Icon={Check}
            isSelected={favoriteGoals.includes(goal)}
            key={goal}
            onToggle={toggleGoal}
            text="text-xs"
            topic={goal}
          />
        ))}
      </div>

      <section className="space-y-3 rounded-xl border border-dashed border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#551EE7] dark:text-[#a388ff]" />
          <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
            Adicionar Novos Objetivos
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-10">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Objetivo
            </Label>

            <Input
              className="mt-1 h-10 w-full rounded-xl border-zinc-200 bg-white pl-3 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomGoalChange}
              onKeyDown={handleKeyDown}
              placeholder="Adicionar outro tema específico (ex: Odontologia, Logística, Aviação...)"
              type="text"
              value={customGoal}
            />
          </div>

          <div className="flex items-end sm:col-span-2">
            <Button
              className="h-10 w-full bg-[#551EE7] text-xs font-semibold text-white hover:bg-[#4412c9] dark:bg-[#551EE7] dark:hover:bg-[#6833ff]"
              disabled={!customGoal.trim()}
              onClick={addCustomGoal}
              type="button"
            >
              Adicionar
            </Button>
          </div>
        </div>
      </section>
    </section>
  )
}
