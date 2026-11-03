import { cn } from '@/lib/utils'

interface HighlightedSentenceProps {
  className?: string
  mark?: string
  sentence: string
}

export default function HighlightedSentence({
  sentence,
  className,
  mark,
}: HighlightedSentenceProps) {
  const parts = sentence.split(/(<mark>.*?<\/mark>|'[^']*'|\[[^\]]*\])/g)
  const highlightedParts = new Map<string, number>()

  return (
    <p
      className={cn(
        'font-semibold text-[#1C192A] text-base leading-relaxed md:text-lg dark:text-zinc-100',
        className
      )}
    >
      {parts.map((part) => {
        const isMarkTag = part.startsWith('<mark>') && part.endsWith('</mark>')
        const isDelimitedText =
          (part.startsWith("'") && part.endsWith("'")) ||
          (part.startsWith('[') && part.endsWith(']'))

        if (isMarkTag || isDelimitedText) {
          const occurrence = highlightedParts.get(part) ?? 0
          highlightedParts.set(part, occurrence + 1)
          const content = isMarkTag
            ? part.replace(/<\/?mark>/g, '')
            : part.slice(1, -1)

          return (
            <mark
              className={cn(
                'mx-0.5 rounded-full bg-[#E6DEFF] px-2 py-0.5 font-bold text-[#551EE7] dark:border dark:border-[#6E44FF]/20 dark:bg-[#3B2282] dark:text-white',
                mark
              )}
              key={`${part}-${occurrence}`}
            >
              {content}
            </mark>
          )
        }
        return part
      })}
    </p>
  )
}
