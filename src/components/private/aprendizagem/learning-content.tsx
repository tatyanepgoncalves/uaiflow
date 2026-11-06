'use client'

import { Sparkles, Volume2 } from 'lucide-react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { usePracticeFlow } from '@/hooks/aprendizagem/use-practice-flow'
import PracticeCompleted from './estado/practice-completed'
import PracticeError from './estado/practice-error'
import PracticeHeader from './practice-header'

interface PracticePageProps {
  userId: string
}

export default function PracticePage({ userId }: PracticePageProps) {
  const {
    chunksPractice,
    currentChunk,
    currentIndex,
    form,
    isCompleted,
    isErrorChunksPractice,
    isFocusMode,
    isLoadingChunksPractice,
    onSubmit,
    refetchChunksPractice,
    setCurrentIndex,
    setIsFocusMode,
    selectedContext,
  } = usePracticeFlow({ userId })

  const chunks = chunksPractice?.chunks || []
  const topics = [
    ...(selectedContext?.interests ?? []),
    ...(selectedContext?.learningGoals ?? []),
    ...(selectedContext?.professionArea ?? []),
    selectedContext?.title ?? '',
  ]
    .map((topic) => topic.trim())
    .filter(Boolean)

  const handleToggleFocus = useCallback(() => {
    setIsFocusMode((previousFocusMode) => !previousFocusMode)
  }, [setIsFocusMode])

  if (isLoadingChunksPractice) {
    return (
      <div className="flex min-h-screen items-center justify-center text-zinc-500">
        Sincronizando motor SM-2...
      </div>
    )
  }

  if (isErrorChunksPractice) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <PracticeError onRetry={refetchChunksPractice} />
      </div>
    )
  }

  // Se completou todos os chunks da sessão diária
  if (isCompleted) {
    return (
      <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center p-6">
        <PracticeCompleted
          topics={topics}
          userContextId={selectedContext?.id}
        />
      </div>
    )
  }

  const userInput = form.watch('userInput')

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentChunk?.slug) {
      return
    }

    const success = await onSubmit(currentChunk.slug, {
      audioUrl: null,
      userInput,
    })

    if (success) {
      form.reset()
      if (currentIndex + 1 < chunks.length) {
        setCurrentIndex((prev) => prev + 1)
      } else {
        refetchChunksPractice()
      }
    }
  }

  return (
    <main
      className={`min-h-screen space-y-6 p-4 transition-all sm:p-8 ${
        isFocusMode ? 'mx-auto max-w-2xl' : 'mx-auto max-w-4xl'
      }`}
    >
      {/* 1. Header de Progresso */}
      <PracticeHeader
        currentExpression={currentChunk.expression}
        currentIndex={currentIndex}
        isFocusMode={isFocusMode}
        onToggleFocus={handleToggleFocus}
        total={chunks.length}
      />

      {/* 2. Card Principal do Chunk */}
      <section className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#15102a]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-purple-100 px-3 py-1 font-bold text-[#551EE7] text-xs uppercase dark:bg-[#551EE7]/20 dark:text-[#B892FF]">
            {currentChunk.type}
          </span>
          <span className="text-xs text-zinc-400">
            Nível CEFR {currentChunk.srsLevel || 'B1'}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="font-black font-serif text-3xl text-zinc-950 uppercase tracking-tight sm:text-4xl dark:text-zinc-50">
            {currentChunk.expression}
          </h1>
          <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 dark:border-white/10 dark:bg-zinc-900">
            <Volume2 className="size-4 text-[#551EE7]" />
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-300">
              {currentChunk.associativePhoneticMethod || '/IPA/'}
            </span>
          </div>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed sm:text-base dark:text-zinc-300">
          {currentChunk.meaning}
        </p>

        {/* Caixa de Exemplo / Contexto */}
        {currentChunk.exampleSentence ? (
          <div className="space-y-1 rounded-2xl border border-purple-100 bg-[#F9F8FE] p-4 dark:border-white/5 dark:bg-[#1C1636]">
            <span className="font-bold text-[#551EE7] text-xs dark:text-[#B892FF]">
              Exemplo Prático:
            </span>
            <p className="text-xs text-zinc-600 italic dark:text-zinc-300">
              &ldquo;{currentChunk.exampleSentence}&rdquo;
            </p>
          </div>
        ) : null}
      </section>

      {/* 3. Bloco de Produção Autoral integrando o Hook Form */}
      <form
        className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#15102a]"
        onSubmit={handleFormSubmit}
      >
        <div>
          <h3 className="font-bold text-base text-zinc-900 dark:text-white">
            Produção Autoral
          </h3>
          <p className="text-xs text-zinc-500">
            Construa uma oração genuína refletindo sua semana utilizando o chunk
            &ldquo;{currentChunk.expression}&rdquo;.
          </p>
        </div>

        <Textarea
          {...form.register('userInput')}
          className="min-h-32 rounded-2xl border-zinc-200 bg-zinc-50 p-4 text-sm dark:border-white/10 dark:bg-zinc-950"
          placeholder={'Ex: I really look forward to...'}
        />

        <div className="flex items-center justify-between pt-2">
          <span className="font-mono text-xs text-zinc-400">
            {userInput?.length || 0} caracteres •{' '}
            {userInput?.trim() ? userInput.trim().split(/\s+/).length : 0}{' '}
            palavras
          </span>

          <Button
            className="h-11 rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] px-6 font-semibold text-white shadow-[#6E44FF]/25 shadow-md hover:opacity-90"
            disabled={form.formState.isSubmitting || !userInput?.trim()}
            type="submit"
          >
            <Sparkles className="mr-2 size-4" />
            {form.formState.isSubmitting
              ? 'Avaliando com IA...'
              : 'Submeter Frase para Avaliação da IA'}
          </Button>
        </div>
      </form>
    </main>
  )
}
