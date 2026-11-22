import { cn } from '@/lib/utils'

interface HighlightedSentenceProps {
  className?: string
  sentence: string
}

export default function HighlightedSentence({
  sentence,
  className,
}: HighlightedSentenceProps) {
  const parts = sentence.split(/(\([^)]*\)|\[[^\]]*\]|\{[^}]*\})/g)
  const highlightedParts = new Map<string, number>()

  return (
    <p
      className={cn(
        'font-semibold text-[#1C192A] text-xs leading-relaxed dark:text-zinc-100',
        className
      )}
    >
      {parts.map((part) => {
        const isDelimitedText =
          (part.startsWith('(') && part.endsWith(')')) ||
          (part.startsWith('[') && part.endsWith(']')) ||
          (part.startsWith('{') && part.endsWith('}'))

        if (isDelimitedText) {
          const occurrence = highlightedParts.get(part) ?? 0
          highlightedParts.set(part, occurrence + 1)
          const content = part.slice(1, -1)

          return (
            <span
              className="bg-transparent font-semibold text-zinc-800 dark:text-zinc-100"
              key={`${part}-${occurrence}`}
            >
              {content}
            </span>
          )
        }
        return part
      })}
    </p>
  )
}
