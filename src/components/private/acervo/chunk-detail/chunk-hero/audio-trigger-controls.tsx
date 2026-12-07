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
    <div
      aria-label="Ouvir pronúncia"
      className={cn(
        'bg-surface-container inline-flex items-center gap-1 rounded-full p-1',
        className
      )}
      role="group"
    >
      {speeds.map(({ label, onClick, rate }) => {
        const active = isPlaying === rate
        const Icon = active ? Pause : Play

        return (
          <Button
            aria-pressed={active}
            className={cn(
              'h-8 rounded-full px-3.5 text-xs font-semibold',
              active
                ? 'bg-primary-100 text-primary-800 dark:bg-secondary-600/40 dark:text-secondary-100'
                : 'text-description-primary hover:text-heading-primary'
            )}
            key={label}
            onClick={onClick}
            type="button"
            variant="ghost"
          >
            <Icon aria-hidden="true" className="mr-1.5 size-3.5 shrink-0" />
            {label}
          </Button>
        )
      })}
    </div>
  )
}
