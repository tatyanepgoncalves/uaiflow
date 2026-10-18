import { memo, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface TopicButtonProps {
  code: string
  isSelected: boolean
  onToggle: (topic: string) => void
  slug: string
  topic: string
}

export const TopicButton = memo(function TopicButton({
  topic,
  isSelected,
  onToggle,
  code,
  slug,
}: TopicButtonProps) {
  const handleClick = useCallback(() => {
    onToggle(topic)
  }, [topic, onToggle])

  return (
    <button
      className={cn(
        'group relative flex w-full cursor-pointer flex-col justify-between gap-3 rounded-xl border p-3.5 text-left transition-all duration-200',
        // Responsividade adaptativa: 1 coluna no mobile, 2 no tablet e 8 em desktop
        'sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-11rem)] min-[1600px]:w-[calc(33.333%-15rem)]',
        isSelected
          ? 'border-[#551ee7] bg-[#F7F1FF] shadow-[#551ee7]/5 shadow-md dark:border-[#6e44ff] dark:bg-[#1f173d]/90'
          : 'border-[#eae6fb] bg-[#FAF9FD] hover:border-zinc-300 hover:bg-zinc-100/60 dark:border-[#b892ff]/15 dark:bg-[#1b1435] dark:hover:bg-[#221945]'
      )}
      onClick={handleClick}
      type="button"
    >
      {/* Código / Sigla do Idioma */}
      <div className="flex items-center justify-between">
        <span className="font-extrabold font-heading text-lg text-zinc-800 uppercase tracking-wider sm:text-xl dark:text-zinc-100">
          {code}
        </span>

        {/* Indicador visual de seleção */}
        <div
          className={cn(
            'h-2 w-2 rounded-full transition-all',
            isSelected
              ? 'bg-[#551ee7] ring-4 ring-[#551ee7]/20 dark:bg-[#8054ff]'
              : 'bg-zinc-300 dark:bg-zinc-700'
          )}
        />
      </div>

      {/* Rótulos e Descrições */}
      <div className="space-y-0.5 truncate">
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
        <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
          {slug}
        </p>
      </div>
    </button>
  )
})
