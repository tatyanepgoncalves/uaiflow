import { useParams, useRouter } from 'next/navigation'
import React, { FormEvent, useCallback, useEffect, useState } from 'react'
import useChunkDetail from '../chunks/use-chunk-detail'
import useCreateSentence from '../chunks/use-create-sentence'
import { Sentences } from '@/types/sentences'
import { CHUNK_PATH, isEditable, readQueue } from '@/utils/central-de-aprendizagem'

export default function useCentralAprendizagem() {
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
          if (response && response.evaluation) {
            setCorrection(response.evaluation)
            form.reset()
          }
        })(event)
      }
      
    return {
      router, chunkDetail, isErrorChunk, isLoadingChunk, form, onSubmit, correction, setCorrection, slugsQueue, setSlugsQueue, handleGoNext, handleGoPrev, handleRetry, handleFormSubmit, handleNavigate, prevSlug, hasQueue, currentIndex, nextSlug
    }
  
}
