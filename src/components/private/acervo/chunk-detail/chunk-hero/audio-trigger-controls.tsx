'use client'

import { Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useChunkInfo from '@/hooks/chunks/use-chunk-info'
import { cn } from '@/lib/utils'

interface AudioTriggerControlsProps {
  /** URL de um arquivo de áudio customizado (opcional) */
  audioUrl?: string
  className?: string
  isEditing: boolean
  languageFocus: string
  /** Texto para reproduzir usando Web Speech Synthesis (opcional) */
  textToSpeak?: string
}

export default function AudioTriggerControls({
  textToSpeak,
  audioUrl,
  className,
  languageFocus,
  isEditing,
}: AudioTriggerControlsProps) {
  const { isPlaying, handlePlayNormal, handlePlaySlow } = useChunkInfo({
    audioUrl,
    languageFocus,
    textToSpeak,
  })

  return (
    <div
      className={cn(
        isEditing
          ? 'hidden'
          : 'inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-100 p-1 shadow-sm dark:border-[#b892ff]/15 dark:bg-[#0e091f]/90',
        className
      )}
    >
      {/* Botão Velocidade Normal (1.0x) */}
      <Button
        className={cn(
          'h-9 rounded-full px-4 font-semibold text-xs transition-all duration-200',
          isPlaying === 1.0
            ? 'bg-[#7A52FF] text-white shadow-[#7A52FF]/30 shadow-md hover:bg-[#6833FF]'
            : 'text-zinc-700 hover:bg-zinc-200/60 dark:text-[#B892FF] dark:hover:bg-white/5'
        )}
        onClick={handlePlayNormal}
        type="button"
        variant="ghost"
      >
        {isPlaying === 1.0 ? (
          <Pause className="mr-1.5 h-4 w-4 shrink-0 text-white" />
        ) : (
          <Play className="mr-1.5 h-4 w-4 shrink-0 text-zinc-400 dark:text-[#B892FF]/70" />
        )}
        <span>1.0x</span>
      </Button>

      {/* Botão Velocidade Lenta (0.75x) */}
      <Button
        className={cn(
          'h-9 rounded-full px-4 font-semibold text-xs transition-all duration-200',
          isPlaying === 0.75
            ? 'bg-[#7A52FF] text-white shadow-[#7A52FF]/30 shadow-md hover:bg-[#6833FF]'
            : 'text-zinc-500 hover:bg-zinc-200/60 dark:text-[#B892FF]/70 dark:hover:bg-white/5'
        )}
        onClick={handlePlaySlow}
        type="button"
        variant="ghost"
      >
        {isPlaying === 0.75 ? (
          <Pause className="mr-1.5 h-4 w-4 shrink-0 text-white" />
        ) : (
          <Play className="mr-1.5 h-4 w-4 shrink-0 text-zinc-400 dark:text-[#B892FF]/70" />
        )}

        <span>0.75x</span>
      </Button>
    </div>
  )
}
