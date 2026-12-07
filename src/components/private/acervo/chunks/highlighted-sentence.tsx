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
    <p className={cn('text-description-primary leading-relaxed', className)}>
      {parts.map((part, index) => {
        // Com grupo de captura, os trechos destacados ficam nos índices ímpares
        const key = `${index}-${part}`

        if (index % 2 === 1) {
          return (
            <strong
              className={cn(
                'text-heading-primary font-semibold',
                highlightClassName
              )}
              key={key}
            >
              {part.slice(1, -1)}
            </strong>
          )
        }

        return <span key={key}>{part}</span>
      })}
    </p>
  )
}
