'use client'

import { Separator } from '@/components/ui/separator'
import type { UserContextFlow } from '@/hooks/contexts/criar-contexto/use-user-context'
import type { AccentOption } from '@/types/languages'
import AccentSection from './accent-section'
import LanguageSection from './language-section'

interface LanguageContentProps {
  flow: UserContextFlow
}

export default function LanguageContent({ flow }: LanguageContentProps) {
  const { accentFlow, languageFlow } = flow

  const {
    setSelectedLanguageCode,
    isErrorLanguage,
    isLoadingLanguages,
    languages,
    selectedLanguage,
    selectedLanguageCode,
  } = languageFlow

  const accentOptions: AccentOption[] = accentFlow.availableAccents.map(
    (accent) => ({
      value: accent.name,
      label: accent.name,
      description: accent.description,
      flag: accent.flag,
    })
  )

  const handleLanguageChange = (next: string | null) => {
    if (!next || next === selectedLanguageCode) {
      return
    }
    setSelectedLanguageCode(next)
    accentFlow.setSelectedAccent('')
  }

  return (
    <div className="space-y-5">
      <LanguageSection
        handleLanguageChange={handleLanguageChange}
        isErrorLanguage={isErrorLanguage}
        isLoadingLanguages={isLoadingLanguages}
        languages={languages}
        selectedLanguage={selectedLanguage}
        selectedLanguageCode={selectedLanguageCode}
      />

      <Separator />

      <AccentSection
        accentOptions={accentOptions}
        flow={flow}
        selectedLanguage={selectedLanguage}
      />
    </div>
  )
}
