import { AlertTriangle } from 'lucide-react'
import { CEFR_LEVELS } from '../../../../hooks/contexts/criar-contexto/data'
import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'
import LevelPicker from './level-picker'

interface CEFRSectionProps {
  flow: UserContextFlow
  mode?: 'both' | 'current' | 'target'
}

export default function CEFRSection({ flow, mode }: CEFRSectionProps) {
  const { currentLevel, setCurrentLevel, setTargetLevel, targetLevel } =
    flow.levelCefrFlow

  const currentIndex = CEFR_LEVELS.findIndex((l) => l.level === currentLevel)
  const targetIndex = CEFR_LEVELS.findIndex((l) => l.level === targetLevel)
  const isTargetBelowCurrent =
    currentIndex >= 0 && targetIndex >= 0 && targetIndex < currentIndex

  return (
    <section
      className={
        mode === 'both'
          ? 'grid grid-cols-1 items-stretch gap-6 xl:grid-cols-2 xl:gap-8'
          : 'space-y-4'
      }
    >
      {mode === 'both' || mode === 'current' ? (
        <LevelPicker
          description="Onde você sente que está hoje no idioma."
          id="cefr-current"
          levels={CEFR_LEVELS}
          onChange={setCurrentLevel}
          title="Qual seu nível hoje?"
          tone="primary"
          value={currentLevel}
        />
      ) : null}

      {mode === 'both' || mode === 'target' ? (
        <LevelPicker
          description="Até onde você quer chegar com este treino."
          id="cefr-target"
          levels={CEFR_LEVELS}
          onChange={setTargetLevel}
          title="Onde você quer chegar?"
          tone="success"
          value={targetLevel}
        />
      ) : null}

      {isTargetBelowCurrent && mode !== 'current' ? (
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
