'use client'

import { TabsContent } from '@/components/ui/tabs'
import useUserContext from '../contexto/use-user-context'
import Languages from './languages/languages'

export default function LeftColumn() {
  const flow = useUserContext()

  return (
    <div className="flex h-full w-full min-w-0 flex-col justify-between rounded-xl bg-white p-3.5 shadow-md sm:p-5 lg:col-span-8 lg:p-6 dark:border dark:border-[#b892ff]/15 dark:bg-[#15102a]">
      <TabsContent
        className="mt-0 h-full w-full focus-visible:outline-none"
        value="idiomas"
      >
        <Languages
          addCustomLanguage={flow.languageFlow.addCustomLanguage}
          customLanguageCode={flow.languageFlow.customLanguageCode}
          customLanguageName={flow.languageFlow.customLanguageName}
          handleBackTab={flow.handleBackTab}
          handleCustomCodeChange={flow.languageFlow.handleCustomCodeChange}
          handleCustomNameChange={flow.languageFlow.handleCustomNameChange}
          handleKeyDownLanguage={flow.languageFlow.handleKeyDownLanguage}
          handleNextTab={flow.handleNextTab}
          isNextDisabled={flow.isNextDisabled}
          languages={flow.languageFlow.languages}
          selectedLanguageCode={flow.languageFlow.selectedLanguageCode}
          toggleLanguage={flow.languageFlow.toggleLanguage}
        />
      </TabsContent>
    </div>
  )
}
