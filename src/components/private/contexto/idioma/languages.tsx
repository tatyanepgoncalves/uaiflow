'use client'

import { ChevronRight, Plus } from 'lucide-react'
import type React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import type { LanguageItem } from '@/services/languages-service'
import { TopicButton } from '../topic-button'

interface LanguagesProps {
  addCustomLanguage: () => void
  customLanguageCode: string
  customLanguageName: string
  handleBackTab?: () => void
  handleCustomCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleCustomNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleKeyDownLanguage: (e: React.KeyboardEvent<HTMLInputElement>) => void
  handleNextTab: () => void
  isNextDisabled: boolean
  languages: LanguageItem[]
  selectedLanguageCode: string
  toggleLanguage: (code: string) => void
}

export default function Languages({
  addCustomLanguage,
  customLanguageCode,
  customLanguageName,
  handleBackTab,
  handleCustomCodeChange,
  handleCustomNameChange,
  handleKeyDownLanguage,
  handleNextTab,
  isNextDisabled,
  languages,
  selectedLanguageCode,
  toggleLanguage,
}: LanguagesProps) {
  return (
    <div className="flex flex-col lg:space-y-2 min-[1600px]:space-y-6">
      {/* Cabeçalho da Etapa */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="font-bold text-[#551EE7] text-xs dark:text-[#a388ff]">
            1
          </span>
        </div>
        <div>
          <h3 className="font-bold font-heading text-base text-zinc-900 sm:text-lg dark:text-zinc-100">
            Idioma & Variante de Sotaque
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Escolha um idioma existente ou cadastre um novo abaixo.
          </p>
        </div>
      </div>

      {/* Lista de Idiomas Dinâmicos */}
      <div className="flex flex-wrap gap-2.5">
        {languages.map((lang) => (
          <TopicButton
            code={lang.code}
            isSelected={selectedLanguageCode === lang.code}
            key={lang.code || lang.id}
            // biome-ignore lint/performance/noJsxPropsBind: it's necessary
            onToggle={() => toggleLanguage(lang.code)}
            slug={lang.slug}
            topic={lang.name}
          />
        ))}
      </div>

      {/* Seção de Criação de Idioma Customizado (UI/UX Aprimorada) */}
      <div className="space-y-3 rounded-xl border border-zinc-200 border-dashed bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#551EE7] dark:text-[#a388ff]" />
          <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
            Adicionar Novo Idioma Personalizado
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Nome do Idioma
            </Label>
            <Input
              className="mt-1 h-10 border-zinc-200 bg-white text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomNameChange}
              onKeyDown={handleKeyDownLanguage}
              placeholder="Ex: Italiano, Sueco..."
              type="text"
              value={customLanguageName}
            />
          </div>

          <div className="sm:col-span-3">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Sigla / Código
            </Label>
            <Input
              className="mt-1 h-10 border-zinc-200 bg-white text-xs text-zinc-900 uppercase focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              maxLength={4}
              onChange={handleCustomCodeChange}
              onKeyDown={handleKeyDownLanguage}
              placeholder="Ex: it"
              type="text"
              value={customLanguageCode}
            />
          </div>

          <div className="flex items-end sm:col-span-2">
            <Button
              className="h-10 w-full bg-[#551EE7] font-semibold text-white text-xs hover:bg-[#4412c9] dark:bg-[#551EE7] dark:hover:bg-[#6833ff]"
              disabled={!customLanguageName.trim()}
              onClick={addCustomLanguage}
              type="button"
            >
              Adicionar
            </Button>
          </div>
        </div>
      </div>

      <Separator className="my-2 bg-zinc-200 dark:bg-zinc-800" />

      {/* Rodapé de Navegação */}
      <div className="flex items-center justify-between pt-2">
        {handleBackTab ? (
          <Button
            className="h-10 border-input bg-card px-7 py-4 font-bold text-foreground text-sm hover:bg-accent hover:text-accent-foreground"
            onClick={handleBackTab}
            type="button"
          >
            Voltar
          </Button>
        ) : (
          <div />
        )}

        <Button
          className="h-10 rounded-xl bg-[#551EE7] px-6 font-bold text-white text-xs shadow-[#551EE7]/20 shadow-lg transition-all hover:bg-[#4412c9] sm:text-sm dark:text-white"
          disabled={isNextDisabled}
          onClick={handleNextTab}
          type="button"
        >
          <span>Avançar</span>
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
