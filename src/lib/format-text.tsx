import { cn } from '@/lib/utils'

// Aspa simples só conta quando não está colada em letras (evita "don't")
const HIGHLIGHT_PATTERN =
  /(\([^)]*\)|\[[^\]]*\]|\{[^}]*\}|(?<!\p{L})'[^']+'(?!\p{L}))/u
const POSTGRES_ARRAY_PATTERN = /^\{"(?<values>.*)"\}$/u

interface FormatTextProps {
  className?: string
  highlightClassName?: string
  text: string | string[]
}

export default function FormatText({
  className,
  highlightClassName,
  text,
}: FormatTextProps) {
  const textValue = Array.isArray(text) ? text.join(', ') : text
  const postgresArrayValue =
    POSTGRES_ARRAY_PATTERN.exec(textValue)?.groups?.values
  const normalizedText =
    postgresArrayValue === undefined
      ? textValue
      : postgresArrayValue.replace(/","/gu, ', ')
  const parts = normalizedText.split(HIGHLIGHT_PATTERN)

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
