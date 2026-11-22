import { cn } from '@/lib/utils'

interface HighlightedSentenceProps {
  className?: string
  text?: string
  sentence: string
}

export default function HighlightedSentence({
  sentence,
  className,
  text
}: HighlightedSentenceProps) {
  const parts = sentence.split(/(\([^)]*\)|\[[^\]]*\]|\{[^}]*\})/g)
  const highlightedParts = new Map<string, number>()

  return (
    <p
      // dark:text-zinc-100 text-[#1C192A]
      className={cn(
        'text-xs leading-relaxed',
        className
      )}
    >
      {parts.map((part) => {
        const isDelimitedText =
          (part.startsWith('(') && part.endsWith(')')) ||
          (part.startsWith('[') && part.endsWith(']')) ||
          (part.startsWith('{') && part.endsWith('}')) ||
          (part.startsWith("'") && part.endsWith("'")) 

        if (isDelimitedText) {
          const occurrence = highlightedParts.get(part) ?? 0
          highlightedParts.set(part, occurrence + 1)
          const content = part.slice(1, -1)
          // text-zinc-800 dark:text-zinc-100
          return (
            <span
              className={cn("bg-transparent text-xs font-bold", text)}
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
