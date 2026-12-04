import { CEFR_LEVELS } from '../data'
import type { UserContextFlow } from '../hooks/use-user-context'
import LevelPicker from './level-option'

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
    <section className="grid items-start gap-4 md:grid-cols-2">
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
        <p
          className="text-warning-foreground dark:text-warning text-sm md:col-span-2"
          role="alert"
        >
          O nível objetivo está abaixo do nível atual. Confira se é isso mesmo
          que você quer.
        </p>
      ) : null}
    </section>
  )
}
