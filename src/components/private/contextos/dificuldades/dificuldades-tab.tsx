import { AlertCircle, Plus } from 'lucide-react'
import type React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import BadgeOption from '../badge-option'
import ButtonTabs from '../button-tabs'

interface DificuldadesTabProps {
  addCustomDifficulty: () => void
  allDifficulties: string[]
  customDifficulty: string
  handleBackTab?: () => void
  handleCustomDifficultyChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleKeyDownDifficulty: (e: React.KeyboardEvent<HTMLInputElement>) => void
  handleNextTab?: () => void
  isLastTab: boolean
  isNextDisabled: boolean

  selectedDifficulties: string[]
  selectedLanguageName?: string
  toggleDifficulty: (difficulty: string) => void
}

export default function DificuldadesTab({
  addCustomDifficulty,
  allDifficulties,
  customDifficulty,
  handleCustomDifficultyChange,
  handleKeyDownDifficulty,
  isLastTab,
  selectedDifficulties,
  toggleDifficulty,
  selectedLanguageName,
  handleBackTab,
  handleNextTab,
  isNextDisabled,
}: DificuldadesTabProps) {
  return (
    <div className="space-y-4">
      {/* Cabeçalho */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="font-bold text-[#551EE7] text-xs dark:text-[#a388ff]">
            3
          </span>
        </div>
        <div>
          <h3 className="font-bold font-heading text-base text-zinc-900 sm:text-lg dark:text-zinc-100">
            Quais são as suas principais dificuldades ao aprender o{' '}
            <span>{selectedLanguageName}</span>?
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Selecione ou digite os seus principais desafios para adaptarmos o
            seu aprendizado.
          </p>
        </div>
      </div>

      {/* Lista de Botões de Dificuldade (Predefinidos + Adicionados) */}
      <div className="flex flex-wrap gap-2">
        {allDifficulties.map((difficulty) => (
          <BadgeOption
            Icon={AlertCircle}
            isSelected={selectedDifficulties.includes(difficulty)}
            key={difficulty}
            onToggle={toggleDifficulty}
            topic={difficulty}
          />
        ))}
      </div>

      {/* Input de Nova Dificuldade Customizada */}
      <section className="space-y-3 rounded-xl border border-zinc-200 border-dashed bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#551EE7] dark:text-[#a388ff]" />
          <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
            Adicionar Dificuldade Personalizada
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-10">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Nome da Dificuldade
            </Label>
            <Input
              className="mt-1 h-10 w-full rounded-xl border-zinc-200 bg-white pl-3 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomDifficultyChange}
              onKeyDown={handleKeyDownDifficulty}
              placeholder="Digite uma dificuldade personalizada..."
              type="text"
              value={customDifficulty}
            />
          </div>

          <div className="flex items-end sm:col-span-2">
            <Button
              className="h-10 w-full bg-[#551EE7] font-semibold text-white text-xs hover:bg-[#4412c9] dark:bg-[#551EE7] dark:hover:bg-[#6833ff]"
              disabled={!customDifficulty.trim()}
              onClick={addCustomDifficulty}
              type="button"
            >
              Adicionar
            </Button>
          </div>
        </div>
      </section>

      <Separator />

      {/* Navegação */}
      <ButtonTabs
        handleBackTab={handleBackTab}
        handleNextTab={handleNextTab}
        isLastTab={isLastTab}
        isNextDisabled={isNextDisabled}
      />
    </div>
  )
}
