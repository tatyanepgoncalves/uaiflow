import { useCallback } from 'react'
import { cn } from '@/lib/utils'

interface TopicButtonProps {
  code?: string
  isSelected: boolean
  onToggle: (topic: string) => void
  slug?: string
  topic: string
}

export default function TopicButton({
  isSelected,
  onToggle,
  topic,
}: TopicButtonProps) {
  const handleClick = useCallback(() => {
    onToggle(topic)
  }, [topic, onToggle])

  return (
    <button
      className={cn(
        'group relative flex w-fit cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-1 text-left transition-all duration-200',
        isSelected
          ? 'border-[#551ee7] bg-[#F7F1FF] shadow-[#551ee7]/5 shadow-md dark:border-[#6e44ff] dark:bg-[#1f173d]/90'
          : 'border-[#eae6fb] bg-[#FAF9FD] hover:border-zinc-300 hover:bg-zinc-100/60 dark:border-[#b892ff]/15 dark:bg-[#1b1435] dark:hover:bg-[#221945]'
      )}
      onClick={handleClick}
      type="button"
    >
      {/* Código / Sigla do Idioma */}
      <h3
        className={cn(
          'truncate font-bold text-xs sm:text-sm',
          isSelected
            ? 'text-[#551ee7] dark:text-[#8054ff]'
            : 'text-zinc-800 dark:text-zinc-200'
        )}
      >
        {topic}
      </h3>

      <div
        className={cn(
          'h-2 w-2 rounded-full transition-all',
          isSelected
            ? 'bg-[#551ee7] ring-4 ring-[#551ee7]/20 dark:bg-[#8054ff]'
            : 'bg-zinc-300 dark:bg-zinc-700'
        )}
      />
    </button>
  )
}
