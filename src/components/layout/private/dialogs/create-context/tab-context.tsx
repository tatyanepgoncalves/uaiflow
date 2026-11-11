'use client'

import HobbiesInteresses from '@/components/private/contextos/hobbies-interesses/hobbies-interesses'
import SotaqueFoco from '@/components/private/contextos/idioma-sotaque/idioma-sotaque'
import Languages from '@/components/private/contextos/languages/languages'
import MetasAprendizagem from '@/components/private/contextos/metas-aprendizagem/metas-aprendizagem'
import NivelCefr from '@/components/private/contextos/nivel-cefr/nivel-cefr'
import TemasConteudos from '@/components/private/contextos/temas-conteudos/temas-conteudos'
import useUserContext from '@/components/private/contextos/use-user-context'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function TabContext() {
  const flow = useUserContext()

  return (
    <Tabs
      className="space-y-8"
      // biome-ignore lint/performance/noJsxPropsBind: it's necessary
      // biome-ignore lint/suspicious/noExplicitAny: it's necessary
      onValueChange={(val) => flow.setActiveTab(val as any)}
      value={flow.activeTab}
    >
      <TabsList className="gap-3 shadow-2xl shadow-zinc-800">
        <TabsTrigger value="idiomas">Idiomas</TabsTrigger>
        <TabsTrigger disabled={!flow.handleNextTab} value="sotaque-foco">
          Sotaque & Foco
        </TabsTrigger>
        <TabsTrigger disabled={!flow.handleNextTab} value="temas-conteudos">
          Temas & Conteúdos
        </TabsTrigger>
        <TabsTrigger disabled={!flow.handleNextTab} value="hobbies-interesses">
          Hobbies & Interesses
        </TabsTrigger>
        <TabsTrigger disabled={!flow.handleNextTab} value="nivel-cefr">
          Nível CEFR
        </TabsTrigger>
        <TabsTrigger disabled={!flow.handleNextTab} value="metas-aprendizagem">
          Metas de Aprendizagem
        </TabsTrigger>
      </TabsList>

      <TabsContent className="px-2" value="idiomas">
        <Languages
          addCustomLanguage={flow.languageFlow.addCustomLanguage}
          customLanguageCode={flow.languageFlow.customLanguageCode}
          customLanguageName={flow.languageFlow.customLanguageName}
          handleBackTab={flow.handleBackTab}
          handleCustomCodeChange={flow.languageFlow.handleCustomCodeChange}
          handleCustomNameChange={flow.languageFlow.handleCustomNameChange}
          handleKeyDownLanguage={flow.languageFlow.handleKeyDownLanguage}
          handleNextTab={flow.handleNextTab}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          languages={flow.languageFlow.languages}
          selectedLanguageCode={flow.languageFlow.selectedLanguageCode}
          toggleLanguage={flow.languageFlow.toggleLanguage}
        />
      </TabsContent>

      <TabsContent className="px-2" value="sotaque-foco">
        <SotaqueFoco
          addCustomAccent={flow.accentFlow.addCustomAccent}
          availableAccents={flow.accentFlow.availableAccents}
          customAccentDescription={flow.accentFlow.customAccentDescription}
          customAccentFlag={flow.accentFlow.customAccentFlag}
          customAccentName={flow.accentFlow.customAccentName}
          handleBackTab={flow.handleBackTab}
          handleCustomAccentChange={flow.accentFlow.handleCustomAccentChange}
          handleCustomAccentDescriptionChange={
            flow.accentFlow.handleCustomAccentDescriptionChange
          }
          handleCustomAccentFlagChange={
            flow.accentFlow.handleCustomAccentFlagChange
          }
          handleKeyDownAccent={flow.accentFlow.handleKeyDownAccent}
          handleNextTab={flow.handleNextTab}
          isCreatingAccent={flow.accentFlow.isCreatingAccent}
          isErrorAccents={flow.accentFlow.isErrorAccents}
          isLastTab={flow.isLastTab}
          isLoadingAccents={flow.accentFlow.isLoadingAccents}
          isNextDisabled={flow.isNextDisabled}
          selectedAccent={flow.accentFlow.selectedAccent}
          selectedLanguageName={
            flow.languageFlow.selectedLanguage?.name || 'Idioma selecionado'
          }
          toggleAccent={flow.accentFlow.toggleAccent}
          
        />
      </TabsContent>

      <TabsContent className="px-2" value="temas-conteudos">
        <TemasConteudos
          addCustomTopic={flow.topicsFlow.addCustomTopic}
          allTopics={flow.topicsFlow.allTopics}
          customTopic={flow.topicsFlow.customTopic}
          favoriteTopics={flow.topicsFlow.favoriteTopics}
          handleBackTab={flow.handleBackTab}
          handleCustomTopicChange={flow.topicsFlow.handleCustomTopicChange}
          handleKeyDown={flow.topicsFlow.handleKeyDown}
          handleNextTab={flow.handleNextTab}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          toggleTopic={flow.topicsFlow.toggleTopic}
        />
      </TabsContent>

      <TabsContent className="px-2" value="hobbies-interesses">
        <HobbiesInteresses
          addCustomHobby={flow.hobbiesFlow.addCustomHobby}
          allHobbies={flow.hobbiesFlow.allHobbies}
          customHobby={flow.hobbiesFlow.customHobby}
          favoriteHobbies={flow.hobbiesFlow.favoriteHobbies}
          handleBackTab={flow.handleBackTab}
          handleCustomHobbyChange={flow.hobbiesFlow.handleCustomHobbyChange}
          handleKeyDownHobby={flow.hobbiesFlow.handleKeyDownHobby}
          handleNextTab={flow.handleNextTab}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          toggleHobby={flow.hobbiesFlow.toggleHobby}
        />
      </TabsContent>

      <TabsContent className="px-2" value="nivel-cefr">
        <NivelCefr
          currentLevel={flow.levelCefrFlow.currentLevel}
          handleBackTab={flow.handleBackTab}
          handleNextTab={flow.handleNextTab}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          setCurrentLevel={flow.levelCefrFlow.setCurrentLevel}
          setTargetLevel={flow.levelCefrFlow.setTargetLevel}
          targetLevel={flow.levelCefrFlow.targetLevel}
        />
      </TabsContent>

      <TabsContent className="px-2" value="metas-aprendizagem">
        <MetasAprendizagem flow={flow} />
      </TabsContent>
    </Tabs>
  )
}
