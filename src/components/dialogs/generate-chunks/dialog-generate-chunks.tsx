'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Loader2, Plus, Sparkles, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { CEFR_LEVELS, CHUNK_TYPES } from '@/lib/types'
import { cn } from '@/lib/utils'
import useButtonGenerateChunks from './hooks/use-button-generate-chunks'

interface GenerateAiChunksDialogProps {
  className?: string
  Icon?: LucideIcon
  text?: string
  triggerButton?: React.ReactNode
  userContextId: string
}

export default function GenerateAiChunksDialog({
  userContextId,
  triggerButton,
  className,
  text,
  Icon,
}: GenerateAiChunksDialogProps) {
  const dialog = useButtonGenerateChunks({ userContextId })

  // const handle

  return (
    <Dialog onOpenChange={dialog.setIsOpen} open={dialog.isOpen}>
      <DialogTrigger
        render={
          <Button
            className={cn(
              'gap-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700',
              className
            )}
            variant="default"
          />
        }
      >
        {triggerButton || (
          <>
            {Icon ? (
              <Icon className="size-4 shrink-0" />
            ) : (
              <Sparkles className="size-4 shrink-0" />
            )}
            <span>{text || 'Gerar Chunks com IA'}</span>
          </>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:max-w-2xl dark:border-[#ab55f7]/20 dark:bg-[#15102a] dark:text-white">
        <DialogHeader className="space-y-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold tracking-wider text-purple-700 uppercase dark:bg-purple-950/50 dark:text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Inteligência Artificial Avançada</span>
          </div>
          <DialogTitle className="text-2xl font-bold">
            Gerador Personalizado de Chunks
          </DialogTitle>
          <DialogDescription className="text-sm text-zinc-500 dark:text-zinc-400">
            Configure os parâmetros abaixo para instruir o Gemini a gerar blocos
            de vocabulário de alto impacto para o seu contexto.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-6 pt-4" onSubmit={dialog.onSubmit}>
          {/* Quantidade */}
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              htmlFor="quantity"
            >
              Quantidade de Chunks
            </label>
            <input
              id="quantity"
              max={30}
              min={1}
              type="number"
              {...dialog.register('quantity', { valueAsNumber: true })}
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:ring-2 focus:ring-purple-500 focus:outline-none dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
            />
            {dialog.errors.quantity ? (
              <p className="text-xs text-red-500">
                {dialog.errors.quantity.message}
              </p>
            ) : null}
          </div>

          {/* Níveis CEFR */}
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              htmlFor="cefrLevels"
            >
              Níveis CEFR Desejados
            </label>
            <div className="flex flex-wrap gap-2">
              {CEFR_LEVELS.map((level) => {
                const isSelected = dialog.selectedLevels.includes(level)
                return (
                  <button
                    className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-all ${
                      isSelected
                        ? 'border-purple-600 bg-purple-600 text-white shadow-md shadow-purple-500/20'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-purple-500/50 dark:border-purple-900/30 dark:bg-[#1f163b] dark:text-zinc-300'
                    }`}
                    data-level={level}
                    key={level}
                    onClick={dialog.toggleCefrLevel}
                    type="button"
                  >
                    {level}
                  </button>
                )
              })}
            </div>
            {dialog.errors.cefrLevels ? (
              <p className="text-xs text-red-500">
                {dialog.errors.cefrLevels.message}
              </p>
            ) : null}
          </div>

          {/* Tipos de Chunks (Opcional) */}
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              htmlFor="chunkTypes"
            >
              Tipos de Chunks (Opcional)
            </label>
            <div className="flex flex-wrap gap-2">
              {CHUNK_TYPES.map((t) => {
                const isSelected = dialog.selectedTypes.some(
                  (type) => type === t.value
                )
                return (
                  <button
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-zinc-200 bg-zinc-100 text-zinc-600 hover:border-indigo-500/50 dark:border-purple-900/30 dark:bg-[#1f163b] dark:text-zinc-400'
                    }`}
                    data-type={t.value}
                    key={t.value}
                    onClick={dialog.toggleChunkType}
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
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
                htmlFor="topics"
              >
                Assuntos e Contextos
              </label>
              <Button
                className="gap-1 rounded-xl border-purple-500/30 text-xs text-purple-600 hover:bg-purple-50 dark:text-purple-300 dark:hover:bg-purple-950/30"
                onClick={dialog.handleAppendTopic}
                size="sm"
                type="button"
                variant="outline"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Adicionar Tópico</span>
              </Button>
            </div>

            <div className="max-h-60 space-y-3 overflow-y-auto pr-1">
              {dialog.fields.map((field, index) => (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="group relative space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50/50 p-4 dark:border-purple-900/30 dark:bg-[#1a1235]/60"
                  initial={{ opacity: 0, y: 10 }}
                  key={field.id}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
                      Tópico #{index + 1}
                    </span>
                    {dialog.fields.length > 1 && (
                      <button
                        className="text-zinc-400 transition-colors hover:text-red-500"
                        onClick={dialog.handleRemoveTopic(index)}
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
                      {...dialog.register(`topics.${index}.topic` as const)}
                      className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:ring-2 focus:ring-purple-500 focus:outline-none dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
                    />
                    <textarea
                      placeholder="Descreva o contexto específico de uso (Ex: Reuniões de fechamento de contrato...)"
                      rows={2}
                      {...dialog.register(`topics.${index}.context` as const)}
                      className="w-full resize-none rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-900 focus:ring-2 focus:ring-purple-500 focus:outline-none dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
            {dialog.errors.topics ? (
              <p className="text-xs text-red-500">
                {dialog.errors.topics.message}
              </p>
            ) : null}
          </div>

          {/* Botões de Ação */}
          <div className="flex items-center justify-end gap-3 border-t border-zinc-200 pt-4 dark:border-purple-900/30">
            <Button
              className="rounded-xl text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-purple-950/30"
              onClick={dialog.handleCloseDialog}
              type="button"
              variant="ghost"
            >
              Cancelar
            </Button>
            <Button
              className="gap-2 rounded-xl bg-purple-600 px-6 text-white hover:bg-purple-700"
              disabled={dialog.isGenerating}
              type="submit"
            >
              {dialog.isGenerating ? (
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
