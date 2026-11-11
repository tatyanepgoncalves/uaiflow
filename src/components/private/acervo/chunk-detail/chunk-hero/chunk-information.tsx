// chunk-information.tsx
'use client'

import { Pencil, Save, X } from 'lucide-react'
import BannerAutocomplete from '@/components/dialogs/add-chunks/banner-autocomplete'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Chunks } from '@/types/chunks'
import useChunkEditor from '../hooks/use-chunk-editor'
import AudioTriggerControls from './audio-trigger-controls'
import ChunkAdditionalFields from './chunk-additional-fields'
import ChunkExamples from './chunk-examples'
import ChunkMeaning from './chunk-meaning'

interface ChunkInformationProps {
  chunk: Chunks
}

export default function ChunkInformation({ chunk }: ChunkInformationProps) {
  const {
    cancelEditing,
    draft,
    handleAddContextExample,
    handleAddMicroCollocation,
    handleAutocomplete,
    handleContextExampleChange,
    handleExampleSentenceChange,
    handleExpressionChange,
    handleMicroCollocationChange,
    handleMeaningChange,
    handlePhoneticMethodChange,
    handleRemoveContextExample,
    handleRemoveMicroCollocation,
    handleSeparabilityChange,
    handleStartEditing,
    handleSubmit,
    handleUsageContextChange,
    handleVisuospatialAnchorChange,
    isEditing,
    isGenerating,
    isUpdating,
  } = useChunkEditor({ chunk, slug: chunk.slug })
  const isBusy = isUpdating || isGenerating

  return (
    <form
      className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:p-8 dark:border-white/10 dark:bg-[#0e091f]"
      onSubmit={handleSubmit}
    >
      {/* Cabeçalho do Card */}
      <header className="flex items-center justify-between gap-4 border-zinc-100 border-b pb-5 dark:border-white/5">
        <div className="flex w-fit items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 font-semibold text-zinc-700 tracking-[0.44px] dark:border dark:border-white/5 dark:bg-zinc-900 dark:text-zinc-200">
          <p className="font-black text-2xl text-[#7A52FF] dark:text-[#A855F7]">
            {chunk.language.code}
          </p>
          <p className="text-xs">
            {chunk.language.name} • {chunk.language.accent.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AudioTriggerControls
            audioUrl={chunk.audioUrl ?? undefined}
            isEditing={isEditing}
            languageFocus={chunk.language.accent.name}
            textToSpeak={isEditing ? draft.expression : chunk.expression}
          />
          {isEditing ? (
            <>
              <Button disabled={isBusy} type="submit">
                <Save className="h-4 w-4 shrink-0" />
                Salvar
              </Button>
              <Button
                disabled={isBusy}
                onClick={cancelEditing}
                type="button"
                variant="destructive"
              >
                <X className="h-4 w-4 shrink-0" />
                Cancelar
              </Button>
            </>
          ) : (
            <Button
              className="rounded-full px-5"
              onClick={handleStartEditing}
              type="button"
              variant="chunkSecondary"
            >
              <Pencil className="h-4 w-4 shrink-0" />
              Editar
            </Button>
          )}
        </div>
      </header>

      {isEditing ? (
        <BannerAutocomplete
          description="Sugere significado, exemplos e informações do chunk para você revisar."
          handleAiAutocomplete={handleAutocomplete}
          isGenerating={isGenerating}
        />
      ) : null}

      {/* Seção Principal: Expressão & Significado */}
      <article className="min-w-0 flex-1 space-y-3">
        {isEditing ? (
          <Input
            aria-label="Expressão Alvo"
            className="mb-2 h-14 w-full rounded-md border border-zinc-200 bg-zinc-50 px-3 font-bold text-4xl text-zinc-950 tracking-[-1px] outline-none focus-visible:ring-2 focus-visible:ring-[#7A52FF] md:h-16 lg:h-20 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-50"
            disabled={isBusy}
            onChange={handleExpressionChange}
            required
            value={draft.expression}
          />
        ) : (
          <h1 className="font-bold text-4xl text-zinc-950 tracking-[-1px] md:text-5xl lg:text-6xl dark:text-zinc-50">
            {chunk.expression}
          </h1>
        )}

        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Input
                aria-label="Método fonético associativo (mnemônico)"
                className="h-9 w-full min-w-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 text-xs text-zinc-600 outline-none focus-visible:ring-2 focus-visible:ring-[#7A52FF] dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                disabled={isBusy}
                onChange={handlePhoneticMethodChange}
                required
                value={draft.associativePhoneticMethod}
              />

              <Select
                disabled={isBusy}
                onValueChange={handleSeparabilityChange}
                value={draft.isSeparable ? 'Separável' : 'Inseparável'}
              >
                <SelectTrigger
                  aria-label="Separabilidade"
                  className="h-9 w-md rounded-md border border-zinc-200 bg-zinc-50 px-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-[#7A52FF] dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="Separável">Separável</SelectItem>
                  <SelectItem value="Inseparável">Inseparável</SelectItem>
                </SelectContent>
              </Select>
            </>
          ) : (
            <>
              <p className="text-xs text-zinc-600 tracking-[0.4px] dark:text-zinc-300">
                {chunk.associativePhoneticMethod}
              </p>
              <div className="w-fit rounded-full bg-[#f7f1ff] px-2.5 py-0.5 dark:border dark:border-white/5 dark:bg-zinc-900">
                <p className="font-semibold text-[#551EE7] text-[11px] leading-3.5 tracking-[0.44px] dark:text-[#c4b5fd]">
                  {chunk.isSeparable ? 'Separável' : 'Inseparável'}
                </p>
              </div>
            </>
          )}
        </div>
      </article>

      {/* Caixa de Significado (Definição) */}
      <ChunkMeaning
        isEditing={isEditing}
        isUpdating={isBusy}
        meaning={draft.meaning}
        onMeaningChange={handleMeaningChange}
        onUsageContextChange={handleUsageContextChange}
        usageContext={draft.usageContext}
      />

      {/* Frases de Exemplo */}
      <ChunkExamples
        contextExamples={draft.contextExamples}
        exampleSentence={draft.exampleSentence}
        isEditing={isEditing}
        isUpdating={isBusy}
        onAddContextExample={handleAddContextExample}
        onContextExampleChange={handleContextExampleChange}
        onExampleSentenceChange={handleExampleSentenceChange}
        onRemoveContextExample={handleRemoveContextExample}
      />

      {/* Seção Adicional (Âncora & Microcolocações) */}
      <ChunkAdditionalFields
        isEditing={isEditing}
        isUpdating={isBusy}
        microCollocations={draft.microCollocations}
        onAddMicroCollocation={handleAddMicroCollocation}
        onMicroCollocationChange={handleMicroCollocationChange}
        onRemoveMicroCollocation={handleRemoveMicroCollocation}
        onVisuospatialAnchorChange={handleVisuospatialAnchorChange}
        visuospatialAnchor={draft.visuospatialAnchor}
      />
    </form>
  )
}
