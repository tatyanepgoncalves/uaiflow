'use client'

import { Pencil, Save, X } from 'lucide-react'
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
    handleContextExampleChange,
    handleExampleSentenceChange,
    handleExpressionChange,
    handleMeaningChange,
    handlePhoneticMethodChange,
    handleRemoveContextExample,
    handleSeparabilityChange,
    handleStartEditing,
    handleSubmit,
    handleUsageContextChange,
    isEditing,
    isUpdating,
  } = useChunkEditor({ chunk, slug: chunk.slug })

  return (
    <form
      className="flex flex-col gap-1 rounded-lg border bg-white p-4 shadow-md backdrop-blur-sm md:p-6 dark:border-[#362c5e]/80 dark:bg-[#1a1530]"
      onSubmit={handleSubmit}
    >
      <div className="flex w-fit items-center gap-3 rounded-full bg-[#f7f1ff] px-3 py-1 font-semibold text-[#6e49b1] tracking-[0.44px] dark:border dark:border-[#312852] dark:bg-[#130f24] dark:text-[#c4b5fd]">
        <p className="font-bold text-xl">{chunk.language.code}</p>

        <p className="text-[11px]">
          {chunk.language.name} • {chunk.language.accent.name}
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          {isEditing ? (
            <Input
              aria-label="Expressão"
              className="mb-2 h-12 w-full rounded-md border border-input bg-transparent px-3 font-semibold text-3xl text-[#1c192a] tracking-[-1px] outline-none focus-visible:ring-2 focus-visible:ring-ring md:h-14 md:text-4xl lg:h-16 lg:text-5xl dark:text-[#f5f0ff]"
              disabled={isUpdating}
              onChange={handleExpressionChange}
              required
              value={draft.expression}
            />
          ) : (
            <h1 className="font-semibold text-3xl text-[#1c192a] tracking-[-1px] md:text-4xl lg:text-5xl dark:text-[#f5f0ff]">
              {chunk.expression}
            </h1>
          )}

          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Input
                  aria-label="Método fonético associativo"
                  className="h-8 w-full min-w-0 rounded-md border border-input bg-transparent px-2 text-[#6b6684] text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring dark:text-[#b8aed6]"
                  disabled={isUpdating}
                  onChange={handlePhoneticMethodChange}
                  required
                  value={draft.associativePhoneticMethod}
                />

                <Select
                  disabled={isUpdating}
                  onValueChange={handleSeparabilityChange}
                  value={draft.isSeparable ? 'Separável' : 'Inseparável'}
                >
                  <SelectTrigger
                    aria-label="Separabilidade"
                    className="h-8 w-md rounded-md border border-input bg-transparent px-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                <p className="text-[#6b6684] text-xs tracking-[0.4px] dark:text-[#b8aed6]">
                  {chunk.associativePhoneticMethod}
                </p>
                <div className="w-fit rounded-sm bg-[#ece5fd] px-2 py-0.5 dark:border dark:border-[#3d316a] dark:bg-[#2a224a]">
                  <p className="font-semibold text-[#4800d6] text-[11px] leading-3.5 tracking-[0.44px] dark:text-[#c4b5fd]">
                    {chunk.isSeparable ? 'Separável' : 'Inseparável'}
                  </p>
                </div>
              </>
            )}
          </div>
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
              <Button disabled={isUpdating} type="submit">
                <Save />
                Salvar
              </Button>
              <Button
                disabled={isUpdating}
                onClick={cancelEditing}
                type="button"
                variant="destructive"
              >
                <X />
                Cancelar
              </Button>
            </>
          ) : (
            <Button
              onClick={handleStartEditing}
              type="button"
              variant="chunkSecondary"
            >
              <Pencil />
              Editar
            </Button>
          )}
        </div>
      </div>

      <ChunkMeaning
        isEditing={isEditing}
        isUpdating={isUpdating}
        meaning={draft.meaning}
        onMeaningChange={handleMeaningChange}
        onUsageContextChange={handleUsageContextChange}
        usageContext={draft.usageContext}
      />

      <ChunkExamples
        contextExamples={draft.contextExamples}
        exampleSentence={draft.exampleSentence}
        isEditing={isEditing}
        isUpdating={isUpdating}
        onAddContextExample={handleAddContextExample}
        onContextExampleChange={handleContextExampleChange}
        onExampleSentenceChange={handleExampleSentenceChange}
        onRemoveContextExample={handleRemoveContextExample}
      />
    </form>
  )
}
