'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect, type FormEvent } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'
import useCreateSentence from '@/hooks/chunks/use-create-sentence'
import ChunkDetail from '@/components/private/central-de-aprendizado/page-dinamic/chunk-detail'
import SentenceCorrection from '@/components/private/central-de-aprendizado/page-dinamic/sentence-correction'
import FormCreateSentence from '@/components/private/central-de-aprendizado/page-dinamic/form-create-sentence'
import { UseFormReturn } from 'react-hook-form'


export default function ChunkPracticePage() {
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const { chunkDetail, isErrorChunk, isLoadingChunk } = useChunkDetail(slug)
  const { form, onSubmit } = useCreateSentence()

  const [correction, setCorrection] = useState<any>(null)
  const [slugsQueue, setSlugsQueue] = useState<string[]>([])

  // Carrega a fila de slugs salva pelo ChunksCloudPractice
  useEffect(() => {
    const pendingSlugsString = sessionStorage.getItem('pending_chunks_slugs')
    if (pendingSlugsString) {
      setSlugsQueue(JSON.parse(pendingSlugsString))
    }
  }, [slug])

  // Reseta a correção ao trocar de chunk via seta
  useEffect(() => {
    setCorrection(null)
    form.reset()
  }, [slug, form])

  const currentIndex = slugsQueue.indexOf(slug)
  const prevSlug = currentIndex > 0 ? slugsQueue[currentIndex - 1] : null
  const nextSlug =
    currentIndex !== -1 && currentIndex + 1 < slugsQueue.length
      ? slugsQueue[currentIndex + 1]
      : null

  const handleNavigate = (targetSlug: string | null) => {
    if (!targetSlug) return
    router.push(`/central-de-aprendizagem/${encodeURIComponent(targetSlug)}`)
  }

  // Atalho opcional: Setas do teclado (Alt + Seta Esquerda/Direita)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'ArrowRight' && nextSlug) {
        handleNavigate(nextSlug)
      }
      if (e.altKey && e.key === 'ArrowLeft' && prevSlug) {
        handleNavigate(prevSlug)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  if (isLoadingChunk) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">
        Carregando expressão...
      </div>
    )
  }

  if (isErrorChunk || !chunkDetail) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">
        Expressão não encontrada.
      </div>
    )
  }

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    await form.handleSubmit(async (data) => {
      const response = await onSubmit(slug, data)
      if (response && response.evaluation) {
        setCorrection(response.evaluation)
        form.reset()
      }
    })(event)
  }

  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] w-full items-center justify-center px-4 py-8 sm:px-16">
      
      {/* SETA LATERAL ESQUERDA (Chunk Anterior) */}
      <Button
        aria-label="Chunk anterior"
        className="fixed left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 rounded-full border border-border bg-card/80 text-heading-primary shadow-md backdrop-blur-md transition-all hover:scale-110 hover:border-primary hover:bg-card disabled:pointer-events-none disabled:opacity-20 md:flex lg:left-8"
        disabled={!prevSlug}
        onClick={() => handleNavigate(prevSlug)}
        size="icon"
        title="Chunk anterior (Alt + ←)"
        variant="outline"
      >
        <ChevronLeft className="size-6" />
      </Button>

      {/* CONTEÚDO CENTRAL */}
      <main className="mx-auto w-full max-w-3xl space-y-8">

        {!correction ? (
          <>
          <ChunkDetail chunkDetail={chunkDetail} />
          
          <FormCreateSentence
            chunkDetail={chunkDetail}
            form={form as unknown as UseFormReturn<{ userInput: string}>}
            handleFormSubmit={handleFormSubmit}
          />
          </>
        ) : (
          <div className="animate-fade-in space-y-6">
            <SentenceCorrection
              correction={correction}
              isLoadingCorrection={false}
            />
          </div>
        )}

        {/* NAVEGAÇÃO INFERIOR PARA TELAS MOBILE */}
        <div className="flex items-center justify-between border-t border-border pt-4 md:hidden">
          <Button
            className="gap-1.5 rounded-full"
            disabled={!prevSlug}
            onClick={() => handleNavigate(prevSlug)}
            size="sm"
            variant="outline"
          >
            <ChevronLeft className="size-4" /> Anterior
          </Button>

          <span className="font-mono text-xs text-muted-foreground">
            {currentIndex !== -1 ? `${currentIndex + 1} / ${slugsQueue.length}` : ''}
          </span>

          <Button
            className="gap-1.5 rounded-full"
            disabled={!nextSlug}
            onClick={() => handleNavigate(nextSlug)}
            size="sm"
            variant="outline"
          >
            Próximo <ChevronRight className="size-4" />
          </Button>
        </div>
      </main>

      {/* SETA LATERAL DIREITA (Próximo Chunk) */}
      <Button
        aria-label="Próximo chunk"
        className="fixed right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 rounded-full border border-border bg-card/80 text-heading-primary shadow-md backdrop-blur-md transition-all hover:scale-110 hover:border-primary hover:bg-card disabled:pointer-events-none disabled:opacity-20 md:flex lg:right-8"
        disabled={!nextSlug}
        onClick={() => handleNavigate(nextSlug)}
        size="icon"
        title="Próximo chunk (Alt + →)"
        variant="outline"
      >
        <ChevronRight className="size-6" />
      </Button>

    </div>
  )
}