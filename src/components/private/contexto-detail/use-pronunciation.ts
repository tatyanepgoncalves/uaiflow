'use client'

import { useCallback } from 'react'

/** Pronúncia via Web Speech API (sem arquivos de áudio). */
export function usePronunciation(locale: string) {
  const speak = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return
      }
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = locale
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
    },
    [locale]
  )

  return { speak }
}
