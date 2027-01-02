'use client'

import { Tabs, TabsContent } from '@/components/ui/tabs'
import useLanguageAccent from '@/hooks/contexts/criar-contexto/use-language-accent'
import useLanguages from '@/hooks/contexts/criar-contexto/use-languages'
import AccentContent from './accent-content'
import HeaderContent from './header-content'
import LanguageContent from './language-content'

export default function AdminLanguagesContent() {
  const languageFlow = useLanguages()
  const selectedLanguageId = languageFlow.selectedLanguage?.id || ''
  const accentFlow = useLanguageAccent(selectedLanguageId)

  const handleLanguageChange = (nextCode: string) => {
    if (!nextCode || nextCode === languageFlow.selectedLanguageCode) {
      return
    }
    languageFlow.setSelectedLanguageCode(nextCode)
    accentFlow.setSelectedAccent('')
  }

  return (
    <Tabs className="space-y-4" defaultValue="idiomas">
      <HeaderContent />

      <TabsContent value="idiomas">
        {/* Coluna esquerda: Idiomas */}
        <LanguageContent
          handleLanguageChange={handleLanguageChange}
          languageFlow={languageFlow}
          languages={languageFlow.languages}
          selectedLanguageCode={languageFlow.selectedLanguageCode}
          setSelectedAccent={accentFlow.setSelectedAccent}
          setSelectedLanguageCode={languageFlow.setSelectedLanguageCode}
        />
      </TabsContent>
      <TabsContent value="sotaques">
        {/* Coluna direita: Sotaques do idioma selecionado */}
        <AccentContent
          languageFlow={languageFlow}
          selectedLanguageId={selectedLanguageId}
        />
      </TabsContent>
    </Tabs>
  )
}
