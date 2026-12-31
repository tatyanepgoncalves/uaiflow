'use client'

import { Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useChunkInfo from '@/hooks/chunks/use-chunk-info'
import { cn } from '@/lib/utils'

interface AudioTriggerControlsProps {
  audioUrl?: string
  className?: string
  isEditing: boolean
  languageFocus: string
  textToSpeak?: string
}

export default function AudioTriggerControls({
  audioUrl,
  className,
  isEditing,
  languageFocus,
  textToSpeak,
}: AudioTriggerControlsProps) {
  const { handlePlayNormal, handlePlaySlow, isPlaying } = useChunkInfo({
    audioUrl,
    languageFocus,
    textToSpeak,
  })

  if (isEditing) {
    return null
  }

  const speeds = [
    { label: '1.0x', onClick: handlePlayNormal, rate: 1.0 },
    { label: '0.75x', onClick: handlePlaySlow, rate: 0.75 },
  ]

  return (
    <section
      aria-label="Ouvir pronúncia"
      className={cn(
        'border-border/80 bg-muted/70 inline-flex items-center gap-1 rounded-full border p-0.5 sm:p-1 dark:border-zinc-800/80 dark:bg-zinc-900/70',
        className
      )}
    >
      {speeds.map(({ label, onClick, rate }) => {
        const active = isPlaying === rate
        const Icon = active ? Pause : Play

        return (
          <Button
            aria-pressed={active}
            className={cn(
              'h-5 cursor-pointer rounded-full px-2 text-xs font-semibold transition-all max-sm:w-fit sm:h-8',
              active
                ? 'bg-linear-to-r from-purple-600 to-violet-600 text-white shadow-2xs hover:from-purple-700 hover:to-violet-700'
                : 'text-muted-foreground hover:bg-purple-500/10 hover:text-purple-900 dark:hover:bg-violet-500/15 dark:hover:text-violet-200'
            )}
            key={label}
            nativeButton={false}
            onClick={onClick}
            type="button"
            variant="ghost"
          >
            <Icon
              aria-hidden="true"
              className="mr-1 size-3 shrink-0 sm:mr-1.5 sm:size-3.5"
            />
            <span className="max-sm:text-xs">{label}</span>
          </Button>
        )
      })}
    </section>
  )
}
