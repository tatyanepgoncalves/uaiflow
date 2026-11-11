'use client'

import { Input } from '@/components/ui/input'
import { CircleCheck, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import type { Accent } from '@/types/types'
import ButtonTabs from '../button-tabs'
import AccentOption from './accent-option'

interface SotaqueFocoProps {
  addCustomAccent: () => void
  availableAccents: Accent[]
  customAccentDescription: string
  customAccentFlag: string
  customAccentName: string
  handleBackTab: () => void
  handleCustomAccentChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleCustomAccentDescriptionChange: (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => void
  handleCustomAccentFlagChange:  (e: React.ChangeEvent<HTMLInputElement>) => void
  handleKeyDownAccent: (e: React.KeyboardEvent<HTMLInputElement>) => void
  handleNextTab?: () => void
  isCreatingAccent: boolean
  isErrorAccents: boolean
  isLastTab: boolean
  isLoadingAccents: boolean
  isNextDisabled: boolean

  selectedAccent: string
  selectedLanguageName?: string
  toggleAccent: (accent: string) => void
}

export default function SotaqueFoco({
  addCustomAccent,
  availableAccents,
  customAccentDescription,
  customAccentFlag,
  customAccentName,
  handleCustomAccentChange,
  handleCustomAccentDescriptionChange,
  handleCustomAccentFlagChange,
  handleKeyDownAccent,

  selectedAccent,
  selectedLanguageName,
  toggleAccent,
  handleBackTab,
  handleNextTab,
  isCreatingAccent,
  isErrorAccents,
  isLoadingAccents,
  isNextDisabled,
  isLastTab,
}: SotaqueFocoProps) {
  const renderAccents = () => {
    if (isLoadingAccents) {
      return (
        <p className="py-2 text-xs text-zinc-500">Carregando sotaques...</p>
      )
    }

    if (isErrorAccents) {
      return (
        <p className="py-2 text-red-600 text-xs" role="alert">
          Não foi possível carregar os sotaques deste idioma.
        </p>
      )
    }

    if (availableAccents.length === 0) {
      return (
        <p className="py-2 text-xs text-zinc-500">
          Nenhum sotaque predefinido mapeado para este idioma. Adicione um
          personalizado abaixo.
        </p>
      )
    }

    return (
      <div className="flex flex-wrap gap-2 pt-2">
        {availableAccents.map((accent) => (
          <AccentOption
            accent={accent}
            Icon={CircleCheck}
            isSelected={selectedAccent === accent.name}
            key={accent.id}
            onToggle={toggleAccent}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="font-bold text-[#551EE7] text-xs dark:text-[#a388ff]">
            2
          </span>
        </div>
        <div>
          <h3 className="font-bold font-heading text-base text-zinc-900 sm:text-lg dark:text-zinc-100">
            Variante de Sotaque -{' '}
            <span className="text-primary">{selectedLanguageName}</span>
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Escolha a variação de pronúncia para alinhar a IA com o seu
            objetivo.
          </p>
        </div>
      </div>

      {/* Lista de Sotaques do Idioma Selecionado */}
      {renderAccents()}

      {/* Input com Idioma pré-preenchido + Input para Novo Sotaque */}
      <section className="space-y-3 rounded-xl border border-zinc-200 border-dashed bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#551EE7] dark:text-[#a388ff]" />
          <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
            Adicionar Novo Sotaque Personalizado
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-10">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Nome do Sotaque
            </Label>
            <Input
              className="mt-1 h-10 w-full rounded-xl border-zinc-200 bg-white pl-3 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomAccentChange}
              onKeyDown={handleKeyDownAccent}
              placeholder="Ex: Cockney, Australiano..."
              type="text"
              value={customAccentName}
            />
          </div>

          <div className="flex items-end sm:col-span-2">
            <Button
              className="h-10 w-full bg-[#551EE7] font-semibold text-white text-xs hover:bg-[#4412c9] dark:bg-[#551EE7] dark:hover:bg-[#6833ff]"
              disabled={!customAccentName.trim() || isCreatingAccent}
              onClick={addCustomAccent}
              type="button"
            >
              {isCreatingAccent ? 'Adicionando...' : 'Adicionar'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Descrição
            </Label>
            <Textarea
              className="mt-1 min-h-20 rounded-xl border-zinc-200 bg-white text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomAccentDescriptionChange}
              placeholder="Uma descrição por linha..."
              value={customAccentDescription}
            />
          </div>

          <div className="sm:col-span-4">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Código
            </Label>
            <Input
              className="mt-1 h-10 w-full rounded-xl border-zinc-200 bg-white pl-3 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomAccentFlagChange}
              placeholder="Ex: GB"
              type="text"
              value={customAccentFlag}
            />
          </div>
        </div>
      </section>

      <Separator />

      {/* Rodapé de Navegação */}
      <ButtonTabs
        handleBackTab={handleBackTab}
        handleNextTab={handleNextTab}
        isLastTab={isLastTab}
        isNextDisabled={isNextDisabled}
      />
    </div>
  )
}
