import { AlertTriangle } from 'lucide-react'
import { CEFR_LEVELS } from '../../../../hooks/contexts/criar-contexto/data'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'
import LevelPicker from './level-picker'

interface CEFRSectionProps {
  flow: UserContextFlow
}

export default function CEFRSection({ flow }: CEFRSectionProps) {
  const { currentLevel, setCurrentLevel, setTargetLevel, targetLevel } =
    flow.levelCefrFlow

  const currentIndex = CEFR_LEVELS.findIndex((l) => l.level === currentLevel)
  const targetIndex = CEFR_LEVELS.findIndex((l) => l.level === targetLevel)
  const isTargetBelowCurrent =
    currentIndex >= 0 && targetIndex >= 0 && targetIndex < currentIndex

  return (
    <section className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-2 xl:gap-8">
      <LevelPicker
        description="Onde você está hoje no idioma."
        id="cefr-current"
        levels={CEFR_LEVELS}
        onChange={setCurrentLevel}
        title="Nível Atual"
        tone="primary"
        value={currentLevel}
      />

      <LevelPicker
        description="Qual o seu objetivo CEFR alvo."
        id="cefr-target"
        levels={CEFR_LEVELS}
        onChange={setTargetLevel}
        title="Nível Objetivo"
        tone="success"
        value={targetLevel}
      />

      {isTargetBelowCurrent ? (
        <div
          className="flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/12 p-4 text-xs font-medium text-amber-900 sm:text-sm xl:col-span-2 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200"
          role="alert"
        >
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-300"
          />
          <p className="leading-relaxed">
            O nível objetivo está abaixo do nível atual. Confira se é isso mesmo
            que você quer.
          </p>
        </div>
      ) : null}
    </section>
  )
}
