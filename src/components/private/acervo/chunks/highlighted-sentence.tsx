import { cn } from '@/lib/utils'

// Aspa simples só conta quando não está colada em letras (evita "don't")
const HIGHLIGHT_PATTERN =
  /(\([^)]*\)|\[[^\]]*\]|\{[^}]*\}|(?<!\p{L})'[^']+'(?!\p{L}))/u

interface HighlightedSentenceProps {
  className?: string
  highlightClassName?: string
  sentence: string
}

export default function HighlightedSentence({
  className,
  highlightClassName,
  sentence,
}: HighlightedSentenceProps) {
  const parts = sentence.split(HIGHLIGHT_PATTERN)

  return (
    <p className={cn('text-muted-foreground leading-relaxed', className)}>
      {parts.map((part, index) => {
        // Com grupo de captura, os trechos destacados ficam nos índices ímpares
        const key = `${index}-${part}`

        if (index % 2 === 1) {
          return (
            <mark
              className={cn(
                'rounded-md border border-purple-500/25 bg-purple-500/12 px-1.5 py-0.5 font-semibold text-purple-800 dark:border-violet-400/25 dark:bg-violet-500/20 dark:text-violet-200',
                highlightClassName
              )}
              key={key}
            >
              {part.slice(1, -1)}
            </mark>
          )
        }

        return <span key={key}>{part}</span>
      })}
    </p>
  )
}
