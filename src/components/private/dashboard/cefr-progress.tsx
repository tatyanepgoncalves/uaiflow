import { cn } from '@/lib/utils'

const CEFR_ORDER: readonly string[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

interface CefrProgressProps {
  currentLevel: string
  goalLevel: string
}

export default function CefrProgress({
  currentLevel,
  goalLevel,
}: CefrProgressProps) {
  const currentIndex = CEFR_ORDER.indexOf(currentLevel)
  const goalIndex = CEFR_ORDER.indexOf(goalLevel)
  const remaining = goalIndex - currentIndex

  let summary = 'Você já está na meta. Que tal definir uma nova?'
  if (currentIndex < 0 || goalIndex < 0) {
    summary = 'Nível não reconhecido neste contexto.'
  } else if (remaining > 0) {
    summary = `Faltam ${remaining} ${remaining === 1 ? 'nível' : 'níveis'} para a meta.`
  } else if (remaining < 0) {
    summary = 'A meta está abaixo do nível atual. Vale revisar o contexto.'
  }

  return (
    <section
      aria-labelledby="cefr-title"
      className="bg-card space-y-5 rounded-2xl p-5 md:p-6"
    >
      <div className="space-y-1">
        <h2 className="text-heading-primary font-semibold" id="cefr-title">
          Nível CEFR
        </h2>
        <p className="text-description-primary text-sm">{summary}</p>
      </div>

      <ol className="grid grid-cols-6 gap-2">
        {CEFR_ORDER.map((level, index) => {
          const isCurrent = index === currentIndex
          const isGoal = index === goalIndex
          const isPassed = index < currentIndex

          let tone = 'bg-surface-container-low text-text-tertiary'
          if (isCurrent) {
            tone = 'bg-(image:--gradient-brand) text-primary-foreground'
          } else if (isGoal) {
            tone = 'bg-success/15 text-success-foreground dark:text-success'
          } else if (isPassed) {
            tone =
              'bg-primary-100 text-primary-700 dark:bg-secondary-600/30 dark:text-secondary-200'
          }

          return (
            <li className="space-y-1.5 text-center" key={level}>
              <div
                className={cn(
                  'flex h-12 items-center justify-center rounded-xl text-sm font-bold',
                  tone
                )}
              >
                {level}
              </div>
              <span className="text-text-tertiary block min-h-4 text-[11px]">
                {isCurrent ? 'Atual' : null}
                {isGoal && !isCurrent ? 'Meta' : null}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
