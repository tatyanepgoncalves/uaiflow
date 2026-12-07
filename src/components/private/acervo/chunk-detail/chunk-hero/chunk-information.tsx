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

const SEPARABLE = 'Separável'
const INSEPARABLE = 'Inseparável'

const fieldClass =
  'bg-surface-container border-transparent focus-visible:ring-2'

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
  const accentName = chunk.language.accent.name
  const separabilityLabel = draft.isSeparable ? SEPARABLE : INSEPARABLE

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <p className="bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold">
          <span className="text-sm font-bold">{chunk.language.code}</span>
          {chunk.language.name}
          {accentName ? ` • ${accentName}` : ''}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <AudioTriggerControls
            audioUrl={chunk.audioUrl ?? undefined}
            isEditing={isEditing}
            languageFocus={accentName || chunk.language.name}
            textToSpeak={isEditing ? draft.expression : chunk.expression}
          />

          {isEditing ? (
            <>
              <Button
                className="text-primary-foreground h-10 rounded-full bg-(image:--gradient-brand) px-5 hover:bg-(image:--gradient-brand-hover)"
                disabled={isBusy}
                type="submit"
              >
                <Save aria-hidden="true" className="mr-1.5 size-4" />
                {isUpdating ? 'Salvando...' : 'Salvar'}
              </Button>
              <Button
                className="h-10 rounded-full px-5"
                disabled={isBusy}
                onClick={cancelEditing}
                type="button"
                variant="ghost"
              >
                <X aria-hidden="true" className="mr-1.5 size-4" />
                Cancelar
              </Button>
            </>
          ) : (
            <Button
              className="bg-surface-container text-heading-primary hover:bg-surface-container-high h-10 rounded-full px-5"
              onClick={handleStartEditing}
              type="button"
              variant="ghost"
            >
              <Pencil aria-hidden="true" className="mr-1.5 size-4" />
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

      {/* Expressão */}
      <div className="space-y-3">
        {isEditing ? (
          <Input
            aria-label="Expressão alvo"
            className={`${fieldClass} h-14 text-3xl font-bold md:h-16 md:text-4xl`}
            disabled={isBusy}
            onChange={handleExpressionChange}
            required
            value={draft.expression}
          />
        ) : (
          <h1 className="font-heading text-heading-primary text-4xl font-bold tracking-tight text-balance uppercase md:text-5xl lg:text-6xl">
            {chunk.expression}
          </h1>
        )}

        {isEditing ? (
          <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_12rem]">
            <Input
              aria-label="Método fonético associativo (mnemônico)"
              className={`${fieldClass} h-10 text-sm`}
              disabled={isBusy}
              onChange={handlePhoneticMethodChange}
              required
              value={draft.associativePhoneticMethod}
            />

            <Select
              disabled={isBusy}
              onValueChange={handleSeparabilityChange}
              value={separabilityLabel}
            >
              <SelectTrigger
                aria-label="Separabilidade"
                className="bg-surface-container h-10! w-full border-transparent text-sm"
              >
                <SelectValue>{separabilityLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SEPARABLE}>{SEPARABLE}</SelectItem>
                <SelectItem value={INSEPARABLE}>{INSEPARABLE}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {chunk.associativePhoneticMethod ? (
              <p className="text-description-primary text-sm">
                {chunk.associativePhoneticMethod}
              </p>
            ) : null}
            <span className="bg-surface-container text-description-primary rounded-full px-2.5 py-0.5 text-xs font-semibold">
              {chunk.isSeparable ? 'SEPARABLE' : 'INSEPARABLE'}
            </span>
          </div>
        )}
      </div>

      <ChunkMeaning
        isEditing={isEditing}
        isUpdating={isBusy}
        meaning={draft.meaning}
        onMeaningChange={handleMeaningChange}
        onUsageContextChange={handleUsageContextChange}
        usageContext={draft.usageContext}
      />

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
