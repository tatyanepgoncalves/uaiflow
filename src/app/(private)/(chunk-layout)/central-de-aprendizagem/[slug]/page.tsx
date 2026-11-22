'use client'

import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  type FormEvent,
  useCallback,
  useEffect,
  useState,
} from 'react'
import type { UseFormReturn } from 'react-hook-form'
import ChunkDetail from '@/components/private/central-de-aprendizado/page-dinamic/chunk-detail'
import FormCreateSentence from '@/components/private/central-de-aprendizado/page-dinamic/form-create-sentence'
import SentenceCorrection from '@/components/private/central-de-aprendizado/page-dinamic/sentence-correction'
// Ajuste o caminho abaixo conforme a pasta onde estes dois componentes estão.
import ChunkError from '@/components/private/central-de-aprendizado/state/chunk-error'
import ChunkLoading from '@/components/private/central-de-aprendizado/state/chunk-loading'
import { Button } from '@/components/ui/button'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'
import useCreateSentence from '@/hooks/chunks/use-create-sentence'
import { cn } from '@/lib/utils'
import type { Sentences } from '@/types/sentences'
import ThemeConfig from '@/components/layout/private/header/theme-config'

const QUEUE_KEY = 'pending_chunks_slugs'
const CLOUD_PATH = '/central-de-aprendizado'
const CHUNK_PATH = '/central-de-aprendizagem'

function readQueue(): string[] {
  try {
    const raw = sessionStorage.getItem(QUEUE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as string[]) : []
  } catch {
    return []
  }
}

function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}

/* ------------------------------------------------------------------ */
/* Seta lateral (apenas ≥ lg; no mobile usamos a barra inferior)       */
/* ------------------------------------------------------------------ */

interface NavArrowProps {
  direction: 'prev' | 'next'
  onNavigate: (slug: string | null) => void
  target: string | null
}

function NavArrow({ direction, onNavigate, target }: NavArrowProps) {
  const handleClick = useCallback(
    () => onNavigate(target),
    [onNavigate, target]
  )
  const isPrev = direction === 'prev'
  const Icon = isPrev ? ChevronLeft : ChevronRight

  return (
    <Button
      aria-label={isPrev ? 'Chunk anterior' : 'Próximo chunk'}
      className="hidden size-12 self-center rounded-full border border-border bg-card text-heading-primary shadow-sm transition-colors hover:border-primary hover:bg-card disabled:opacity-30 lg:flex"
      disabled={!target}
      onClick={handleClick}
      size="icon"
      title={isPrev ? 'Chunk anterior (←)' : 'Próximo chunk (→)'}
      variant="outline"
    >
      <Icon className="size-6" />
    </Button>
  )
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ChunkPracticePage() {
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const { chunkDetail, isErrorChunk, isLoadingChunk } = useChunkDetail(slug)
  const { form, onSubmit } = useCreateSentence()

  const [correction, setCorrection] = useState<Sentences | null>(null)
  const [slugsQueue, setSlugsQueue] = useState<string[]>([])

  // Fila de slugs gravada pela nuvem (ChunksCloudPractice).
  useEffect(() => {
    setSlugsQueue(readQueue())
  }, [slug])

  // Ao trocar de chunk, limpa a correção e o formulário.
  useEffect(() => {
    setCorrection(null)
    form.reset()
  }, [slug, form])

  const currentIndex = slugsQueue.indexOf(slug)
  const hasQueue = currentIndex !== -1 && slugsQueue.length > 1
  const prevSlug = hasQueue && currentIndex > 0 ? slugsQueue[currentIndex - 1] : null
  const nextSlug =
    hasQueue && currentIndex < slugsQueue.length - 1
      ? slugsQueue[currentIndex + 1]
      : null

  const handleNavigate = useCallback(
    (targetSlug: string | null) => {
      if (targetSlug) {
        router.push(`${CHUNK_PATH}/${encodeURIComponent(targetSlug)}`)
      }
    },
    [router]
  )

  const handleGoNext = useCallback(
    () => handleNavigate(nextSlug),
    [handleNavigate, nextSlug]
  )
  const handleGoPrev = useCallback(
    () => handleNavigate(prevSlug),
    [handleNavigate, prevSlug]
  )

  const handleRetry = useCallback(() => {
    setCorrection(null)
    form.reset()
  }, [form])

  // Setas do teclado. Antes usava Alt+←/→, que no navegador significa
  // "voltar/avançar no histórico". Agora são as setas simples, ignoradas
  // enquanto a pessoa digita (textarea) ou usa modificadores.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) {
        return
      }
      if (isEditable(e.target)) {
        return
      }
      if (e.key === 'ArrowRight' && nextSlug) {
        handleNavigate(nextSlug)
      }
      if (e.key === 'ArrowLeft' && prevSlug) {
        handleNavigate(prevSlug)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleNavigate, nextSlug, prevSlug])

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    await form.handleSubmit(async (data) => {
      const response = await onSubmit(slug, data)
      if (response?.evaluation) {
        setCorrection(response.evaluation)
        form.reset()
      }
    })(event)
  }

  if (isLoadingChunk) {
    return <ChunkLoading />
  }

  if (isErrorChunk || !chunkDetail) {
    return <ChunkError />
  }

  return (
    <div
      className={cn(
        'mx-auto grid min-h-[calc(100dvh-8rem)] w-full max-w-6xl grid-cols-1 items-center gap-4 px-4 py-6 sm:px-6',
        hasQueue
          ? 'lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:gap-8'
          : 'lg:grid-cols-1'
      )}
    >
      {hasQueue ? (
        <NavArrow direction="prev" onNavigate={handleNavigate} target={prevSlug} />
      ) : null}

      <main className="mx-auto w-full max-w-3xl space-y-6">
        {/* Barra superior: contexto e saída sempre visíveis */}
        <div className="flex items-center justify-between gap-3">
          <Link
            className="inline-flex items-center gap-1.5 rounded-full py-1 text-muted-foreground text-sm transition-colors hover:text-heading-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={CLOUD_PATH}
          >
            <ArrowLeft aria-hidden className="size-4" />
            Voltar à nuvem
          </Link>

          {hasQueue ? (
            <span
              aria-label={`Chunk ${currentIndex + 1} de ${slugsQueue.length}`}
              className="font-mono text-muted-foreground text-xs"
            >
              {currentIndex + 1} / {slugsQueue.length}
            </span>
          ) : null}

          <div className="w-fit max-w-50">
            <ThemeConfig button="rounded-full w-7 h-7" text="sr-only" />
          </div>
        </div>

        {correction ? (
          <div className="animate-fade-in">
            <SentenceCorrection
              correction={correction}
              isLoadingCorrection={false}
              onNext={nextSlug ? handleGoNext : undefined}
              onRetry={handleRetry}
            />
          </div>
        ) : (
          <>
            <ChunkDetail chunkDetail={chunkDetail} />
            <FormCreateSentence
              chunkDetail={chunkDetail}
              form={form as unknown as UseFormReturn<{ userInput: string }>}
              handleFormSubmit={handleFormSubmit}
            />
          </>
        )}

        {/* Navegação inferior: telas abaixo de lg (onde as setas laterais somem) */}
        {hasQueue ? (
          <nav
            aria-label="Navegar entre chunks"
            className="flex items-center justify-between border-border border-t pt-4 lg:hidden"
          >
            <Button
              className="h-11 gap-1.5 rounded-full"
              disabled={!prevSlug}
              onClick={handleGoPrev}
              variant="outline"
            >
              <ChevronLeft className="size-4" /> Anterior
            </Button>

            <Button
              className="h-11 gap-1.5 rounded-full"
              disabled={!nextSlug}
              onClick={handleGoNext}
              variant="outline"
            >
              Próximo <ChevronRight className="size-4" />
            </Button>
          </nav>
        ) : null}
      </main>

      {hasQueue ? (
        <NavArrow direction="next" onNavigate={handleNavigate} target={nextSlug} />
      ) : null}
    </div>
  )
}