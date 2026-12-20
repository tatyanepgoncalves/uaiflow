import { AlertCircle, Target } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { OBJECTIVE_PRESETS } from '@/components/private/metas-desafios/objectives-presets'
import type { CEFRLevel } from '@/types/uaiFlow'
import useUserContext from '../contexts/criar-contexto/use-user-context'

export type ObjectiveType = 'GOAL' | 'DIFFICULTY'

export const TYPE_OPTIONS = [
  {
    value: 'GOAL',
    label: 'Meta',
    icon: Target,
    titlePlaceholder: 'Ex: Dominar phrasal verbs de reunião',
    descriptionPlaceholder:
      'Ex: Quero usar phrasal verbs com naturalidade em reuniões...',
    checked:
      'has-checked:border-purple-600/60 has-checked:bg-purple-500/15 has-checked:text-purple-950 dark:has-checked:border-violet-400/50 dark:has-checked:bg-violet-500/25 dark:has-checked:text-violet-100',
  },
  {
    value: 'DIFFICULTY',
    label: 'Dificuldade',
    icon: AlertCircle,
    titlePlaceholder: 'Ex: Preposições de tempo (in/on/at)',
    descriptionPlaceholder:
      'Ex: Tenho dificuldade em diferenciar in/on em contextos temporais...',
    checked:
      'has-checked:border-rose-500/50 has-checked:bg-rose-500/12 has-checked:text-rose-900 dark:has-checked:border-rose-400/40 dark:has-checked:bg-rose-500/15 dark:has-checked:text-rose-200',
  },
] as const

interface UseMetaFormProps {
  defaultLevel: CEFRLevel
  type: ObjectiveType
}

export default function useMetaForm({ defaultLevel, type }: UseMetaFormProps) {
  const id = useId()
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>(defaultLevel)
  const { languageFlow } = useUserContext()

  useEffect(() => {
    setSelectedLevel(defaultLevel)
  }, [defaultLevel])

  const current = TYPE_OPTIONS.find((o) => o.value === type) ?? TYPE_OPTIONS[0]

  const normalizedLanguage = languageFlow.selectedLanguage?.slug?.toLowerCase()

  const filteredPresets = OBJECTIVE_PRESETS.filter(
    (preset) =>
      preset.level === selectedLevel &&
      preset.type === type &&
      (!preset.languages ||
        (normalizedLanguage
          ? preset.languages.includes(normalizedLanguage)
          : false))
  )

  return {
    current,
    filteredPresets,
    id,
    selectedLevel,
    setSelectedLevel,
  }
}
