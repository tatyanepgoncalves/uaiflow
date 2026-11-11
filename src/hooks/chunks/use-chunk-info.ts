import { useCallback, useState } from 'react'

interface UseChunkInfoProps {
  /** URL de um arquivo de áudio customizado (opcional) */
  audioUrl?: string
  className?: string
  languageFocus: string
  /** Texto para reproduzir usando Web Speech Synthesis (opcional) */
  textToSpeak?: string
}

export type PlaybackSpeed = 1.0 | 0.75

export default function useChunkInfo({
  audioUrl,
  textToSpeak,
  languageFocus,
}: UseChunkInfoProps) {
  const [isPlaying, setIsPlaying] = useState<PlaybackSpeed | null>(null)

  const handlePlay = useCallback(
    (speed: PlaybackSpeed) => {
      // Se estiver tocando na mesma velocidade, interrompe
      if (isPlaying === speed) {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel()
        }
        setIsPlaying(null)
        return
      }

      setIsPlaying(speed)

      // Opção A: Executar áudio via Web Speech API (Text-to-Speech)
      if (textToSpeak && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel() // Cancela fala anterior
        const utterance = new SpeechSynthesisUtterance(textToSpeak)
        utterance.rate = speed
        utterance.lang = languageFocus // Defina o idioma desejado (ex: en-US, pt-BR)

        utterance.onend = () => setIsPlaying(null)
        utterance.onerror = () => setIsPlaying(null)

        window.speechSynthesis.speak(utterance)
        return
      }

      // Opção B: Executar arquivo de áudio de URL
      if (audioUrl) {
        const audio = new Audio(audioUrl)
        audio.playbackRate = speed
        audio.play()

        audio.onended = () => setIsPlaying(null)
        audio.onerror = () => setIsPlaying(null)
      } else {
        // Fallback de demonstração caso não seja fornecida URL/Texto
        setTimeout(() => setIsPlaying(null), 2000)
      }
    },
    [isPlaying, textToSpeak, audioUrl, languageFocus]
  )

  const handlePlayNormal = () => handlePlay(1.0)
  const handlePlaySlow = () => handlePlay(0.75)

  return {
    handlePlay,
    handlePlayNormal,
    handlePlaySlow,
    isPlaying,
    setIsPlaying,
  }
}
