'use client'

import { Save, X } from 'lucide-react'
import EditChunkDialog from '@/components/dialogs/edit-chunk/edit-chunk-dialog'
import ButtonAutocomplete from '@/components/layout/buttons/button-autocomplete'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import useChunkEditor from '@/hooks/chunks/use-chunk-editor'
import type { Chunks } from '@/types/chunks'
import AudioTriggerControls from './audio-trigger-controls'
import ChunkAdditionalFields from './chunk-additional-fields'
import ChunkExamples from './chunk-examples'
import ChunkMeaning from './chunk-meaning'

const SEPARABLE = 'Separável'
const INSEPARABLE = 'Inseparável'

const fieldClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 rounded-xl'

interface ChunkInformationProps {
  chunk: Chunks
  languageId: string
  userContextSlug: string
}

export default function ChunkInformation({
  chunk,
  languageId,
  userContextSlug,
}: ChunkInformationProps) {
  const {
    cancelEditing,
    draft,
    handleAddContextExample,
    handleAddMicroCollocation,
    handleContextExampleChange,
    handleExampleSentenceChange,
    handleExpressionChange,
    handleMicroCollocationChange,
    handleMeaningChange,
    handlePhoneticMethodChange,
    handleRemoveContextExample,
    handleRemoveMicroCollocation,
    handleSeparabilityChange,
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
    <form className="space-y-6 sm:space-y-7" onSubmit={handleSubmit}>
      <div className="border-border/90 bg-card relative overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-7 dark:border-zinc-800/90">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
        />

        <div className="relative space-y-6">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-3.5 py-1.5 text-xs font-semibold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
              <span className="font-mono text-xs font-extrabold uppercase">
                {chunk.language.code}
              </span>
              <span>
                {chunk.language.name}
                {accentName ? ` • ${accentName}` : ''}
              </span>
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
                  <ButtonAutocomplete
                    languageId={languageId}
                    userContextSlug={userContextSlug}
                  />

                  <Button
                    className="h-10 cursor-pointer gap-1.5 rounded-xl bg-linear-to-r from-purple-600 to-violet-600 px-4 text-xs font-semibold text-white shadow-sm shadow-purple-600/20 hover:from-purple-700 hover:to-violet-700 sm:text-sm"
                    disabled={isBusy}
                    type="submit"
                  >
                    <Save aria-hidden="true" className="size-4 shrink-0" />
                    <span>{isUpdating ? 'Salvando...' : 'Salvar'}</span>
                  </Button>
                  <Button
                    className="border-border/90 h-10 cursor-pointer gap-1.5 rounded-xl px-4 text-xs font-semibold hover:border-purple-500/35 hover:bg-purple-500/10 sm:text-sm"
                    disabled={isBusy}
                    onClick={cancelEditing}
                    type="button"
                    variant="outline"
                  >
                    <X aria-hidden="true" className="size-4 shrink-0" />
                    <span>Cancelar</span>
                  </Button>
                </>
              ) : (
                <EditChunkDialog chunk={chunk} />
              )}
            </div>
          </header>

          <div className="space-y-3">
            {isEditing ? (
              <Input
                aria-label="Expressão alvo"
                className={`${fieldClass} h-14 text-2xl font-extrabold sm:h-16 sm:text-4xl`}
                disabled={isBusy}
                onChange={handleExpressionChange}
                required
                value={draft.expression}
              />
            ) : (
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
                  {chunk.expression}
                </span>
              </h1>
            )}

            {isEditing ? (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,1fr)_13rem]">
                <Input
                  aria-label="Método fonético associativo (mnemônico)"
                  className={`${fieldClass} h-10`}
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
                    className="bg-background/80 border-border/80 h-10! w-full rounded-xl text-xs font-medium sm:text-sm"
                  >
                    <SelectValue>{separabilityLabel}</SelectValue>
                  </SelectTrigger>
                  <SelectContent className="border-border/90 bg-card rounded-xl">
                    <SelectItem value={SEPARABLE}>{SEPARABLE}</SelectItem>
                    <SelectItem value={INSEPARABLE}>{INSEPARABLE}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                {chunk.associativePhoneticMethod ? (
                  <p className="text-muted-foreground text-xs sm:text-sm">
                    {chunk.associativePhoneticMethod}
                  </p>
                ) : null}
                <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-0.5 text-[11px] font-bold tracking-wide text-purple-800 uppercase dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
                  {chunk.isSeparable ? 'SEPARABLE' : 'INSEPARABLE'}
                </span>
              </div>
            )}
          </div>
        </div>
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
