'use client'

import { motion } from 'framer-motion'
import { Loader2, Plus, Sparkles, Trash2 } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import useGenerateChunks from './hooks/use-generate-chunks'

interface GenerateAiChunksDialogProps {
  triggerButton?: React.ReactNode
  userContextId: string
}

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
const CHUNK_TYPES = [
  { label: 'Collocation', value: 'COLLOCATION' },
  { label: 'Idiom', value: 'IDIOM' },
  { label: 'Phrasal Verb', value: 'PHRASAL VERB' },
  { label: 'Fixed Phrase', value: 'FIXED PHRASE' },
  { label: 'Chunk Geral', value: 'CHUNK' },
] as const

export default function GenerateAiChunksDialog({
  userContextId,
  triggerButton,
}: GenerateAiChunksDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { form, fields, append, remove, onSubmit, isGenerating } =
    useGenerateChunks({
      onSuccess: () => setIsOpen(false),
      userContextId,
    })

  const {
    register,
    watch,
    getValues,
    setValue,
    formState: { errors },
  } = form
  const selectedLevels = watch('cefrLevels') || []
  const selectedTypes = watch('type') || []

  const toggleCefrLevel = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const level = event.currentTarget.dataset
        .level as (typeof CEFR_LEVELS)[number]
      const currentLevels = getValues('cefrLevels') || []
      if (currentLevels.includes(level)) {
        if (currentLevels.length > 1) {
          setValue(
            'cefrLevels',
            currentLevels.filter((item) => item !== level)
          )
        }
      } else {
        setValue('cefrLevels', [...currentLevels, level])
      }
    },
    [getValues, setValue]
  )

  const toggleChunkType = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const type = event.currentTarget.dataset
        .type as (typeof CHUNK_TYPES)[number]['value']
      const currentTypes = getValues('type') || []
      if (currentTypes.includes(type)) {
        setValue(
          'type',
          currentTypes.filter((item) => item !== type)
        )
      } else {
        setValue('type', [...currentTypes, type])
      }
    },
    [getValues, setValue]
  )

  const handleAppendTopic = useCallback(() => {
    append({ context: '', topic: '' })
  }, [append])

  const handleRemoveTopic = useCallback(
    (index: number) => () => {
      remove(index)
    },
    [remove]
  )

  const handleCloseDialog = useCallback(() => {
    setIsOpen(false)
  }, [])

  // const handle

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger
        render={
          <Button
            className="gap-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700"
            variant="default"
          />
        }
      >
        {triggerButton || (
          <>
            <Sparkles className="h-4 w-4" />
            <span>Gerar Chunks com IA</span>
          </>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:max-w-2xl dark:border-[#ab55f7]/20 dark:bg-[#15102a] dark:text-white">
        <DialogHeader className="space-y-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-purple-100 px-3 py-1 font-semibold text-purple-700 text-xs uppercase tracking-wider dark:bg-purple-950/50 dark:text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Inteligência Artificial Avançada</span>
          </div>
          <DialogTitle className="font-bold text-2xl">
            Gerador Personalizado de Chunks
          </DialogTitle>
          <DialogDescription className="text-sm text-zinc-500 dark:text-zinc-400">
            Configure os parâmetros abaixo para instruir o Gemini a gerar blocos
            de vocabulário de alto impacto para o seu contexto.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-6 pt-4" onSubmit={onSubmit}>
          {/* Quantidade */}
          <div className="space-y-2">
            <label
              className="font-medium text-sm text-zinc-700 dark:text-zinc-300"
              htmlFor="quantity"
            >
              Quantidade de Chunks
            </label>
            <input
              id="quantity"
              max={30}
              min={1}
              type="number"
              {...register('quantity', { valueAsNumber: true })}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
            />
            {errors.quantity ? (
              <p className="text-red-500 text-xs">{errors.quantity.message}</p>
            ) : null}
          </div>

          {/* Níveis CEFR */}
          <div className="space-y-2">
            <label
              className="font-medium text-sm text-zinc-700 dark:text-zinc-300"
              htmlFor="cefrLevels"
            >
              Níveis CEFR Desejados
            </label>
            <div className="flex flex-wrap gap-2">
              {CEFR_LEVELS.map((level) => {
                const isSelected = selectedLevels.includes(level)
                return (
                  <button
                    className={`rounded-xl border px-4 py-2 font-semibold text-sm transition-all ${
                      isSelected
                        ? 'border-purple-600 bg-purple-600 text-white shadow-md shadow-purple-500/20'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-purple-500/50 dark:border-purple-900/30 dark:bg-[#1f163b] dark:text-zinc-300'
                    }`}
                    data-level={level}
                    key={level}
                    onClick={toggleCefrLevel}
                    type="button"
                  >
                    {level}
                  </button>
                )
              })}
            </div>
            {errors.cefrLevels ? (
              <p className="text-red-500 text-xs">
                {errors.cefrLevels.message}
              </p>
            ) : null}
          </div>

          {/* Tipos de Chunks (Opcional) */}
          <div className="space-y-2">
            <label
              className="font-medium text-sm text-zinc-700 dark:text-zinc-300"
              htmlFor="chunkTypes"
            >
              Tipos de Chunks (Opcional)
            </label>
            <div className="flex flex-wrap gap-2">
              {CHUNK_TYPES.map((t) => {
                const isSelected = selectedTypes.some(
                  (type) => type === t.value
                )
                return (
                  <button
                    className={`rounded-lg border px-3 py-1.5 font-medium text-xs transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:border-indigo-500/50 dark:border-purple-900/30 dark:bg-[#1f163b] dark:text-zinc-400'
                    }`}
                    data-type={t.value}
                    key={t.value}
                    onClick={toggleChunkType}
                    type="button"
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Tópicos e Contextos */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                className="font-medium text-sm text-zinc-700 dark:text-zinc-300"
                htmlFor="topics"
              >
                Assuntos e Contextos
              </label>
              <Button
                className="gap-1 rounded-xl border-purple-500/30 text-purple-600 text-xs hover:bg-purple-50 dark:text-purple-300 dark:hover:bg-purple-950/30"
                onClick={handleAppendTopic}
                size="sm"
                type="button"
                variant="outline"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Adicionar Tópico</span>
              </Button>
            </div>

            <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
              {fields.map((field, index) => (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="group relative space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-purple-900/30 dark:bg-[#1a1235]/60"
                  initial={{ opacity: 0, y: 10 }}
                  key={field.id}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-purple-600 text-xs dark:text-purple-400">
                      Tópico #{index + 1}
                    </span>
                    {fields.length > 1 && (
                      <button
                        className="text-zinc-400 transition-colors hover:text-red-500"
                        onClick={handleRemoveTopic(index)}
                        type="button"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    <input
                      placeholder="Ex: Negociações internacionais"
                      type="text"
                      {...register(`topics.${index}.topic` as const)}
                      className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
                    />
                    <textarea
                      placeholder="Descreva o contexto específico de uso (Ex: Reuniões de fechamento de contrato...)"
                      rows={2}
                      {...register(`topics.${index}.context` as const)}
                      className="w-full resize-none rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
            {errors.topics ? (
              <p className="text-red-500 text-xs">{errors.topics.message}</p>
            ) : null}
          </div>

          {/* Botões de Ação */}
          <div className="flex items-center justify-end gap-3 border-zinc-200 border-t pt-4 dark:border-purple-900/30">
            <Button
              className="rounded-xl text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-purple-950/30"
              onClick={handleCloseDialog}
              type="button"
              variant="ghost"
            >
              Cancelar
            </Button>
            <Button
              className="gap-2 rounded-xl bg-purple-600 px-6 text-white hover:bg-purple-700"
              disabled={isGenerating}
              type="submit"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Gerando com IA...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Gerar Chunks</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
