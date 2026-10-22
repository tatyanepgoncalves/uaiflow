'use client'

import { TabsContent } from '@/components/ui/tabs'
import DificuldadesTab from './dificuldades/dificuldades-tab'
import Especificacao from './especificacao/especificacao'
import HobbiesInteresses from './hobbies-interesses/hobbies-interesses'
import SotaqueFoco from './idioma-sotaque/idioma-sotaque'
import Languages from './languages/languages'
import MetasAprendizagem from './metas-aprendizagem/metas-aprendizagem'
import NivelCefr from './nivel-cefr/nivel-cefr'
import TemasConteudos from './temas-conteudos/temas-conteudos'
import type { UserContextFlow } from './use-user-context'

export default function LeftColumn({ flow }: { flow: UserContextFlow }) {
  return (
    <div className="flex h-full w-full min-w-0 flex-col justify-between rounded-xl bg-white p-3.5 shadow-md sm:p-5 lg:col-span-8 lg:p-6 dark:border dark:border-[#b892ff]/15 dark:bg-[#15102a]">
      {/* ESPECIFICACAO */}
      <TabsContent
        className="mt-0 h-full w-full focus-visible:outline-none"
        value="especificacao"
      >
        <Especificacao
          description={flow.description}
          handleBackTab={flow.handleBackTab}
          handleDescriptionChange={flow.handleDescriptionChange}
          handleNextTab={flow.handleNextTab}
          handleTitleChange={flow.handleTitleChange}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          title={flow.title}
        />
      </TabsContent>

      {/* IDIOMAS */}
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
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          languages={flow.languageFlow.languages}
          selectedLanguageCode={flow.languageFlow.selectedLanguageCode}
          toggleLanguage={flow.languageFlow.toggleLanguage}
        />
      </TabsContent>

      {/* SOTAQUE */}
      <TabsContent value="sotaque-foco">
        <SotaqueFoco
          addCustomAccent={flow.accentFlow.addCustomAccent}
          availableAccents={flow.accentFlow.availableAccents}
          customAccentName={flow.accentFlow.customAccentName}
          handleBackTab={flow.handleBackTab}
          handleCustomAccentChange={flow.accentFlow.handleCustomAccentChange}
          handleKeyDownAccent={flow.accentFlow.handleKeyDownAccent}
          handleNextTab={flow.handleNextTab}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          selectedAccent={flow.accentFlow.selectedAccent}
          selectedLanguageName={
            flow.languageFlow.selectedLanguage?.name || 'Idioma selecionado'
          }
          toggleAccent={flow.accentFlow.toggleAccent}
        />
      </TabsContent>

      {/* DIFICULDADES */}
      <TabsContent value="dificuldades">
        <DificuldadesTab
          addCustomDifficulty={flow.difficultiesFlow.addCustomDifficulty}
          allDifficulties={flow.difficultiesFlow.allDifficulties}
          customDifficulty={flow.difficultiesFlow.customDifficulty}
          handleBackTab={flow.handleBackTab}
          handleCustomDifficultyChange={
            flow.difficultiesFlow.handleCustomDifficultyChange
          }
          handleKeyDownDifficulty={
            flow.difficultiesFlow.handleKeyDownDifficulty
          }
          handleNextTab={flow.handleNextTab}
          isLastTab={flow.isLastTab}
          isNextDisabled={flow.isNextDisabled}
          selectedDifficulties={flow.difficultiesFlow.selectedDifficulties}
          selectedLanguageName={
            flow.languageFlow.selectedLanguage?.name || 'Idioma selecionado'
          }
          toggleDifficulty={flow.difficultiesFlow.toggleDifficulty}
        />
      </TabsContent>

      {/* TEMAS & CONTEUDOS */}
      <TabsContent value="temas-conteudos">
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

      {/* HOBBIES & INTERESSES */}
      <TabsContent value="hobbies-interesses">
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

      <TabsContent value="nivel-cefr">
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

      <TabsContent value="metas-aprendizagem">
        <MetasAprendizagem flow={flow} />
      </TabsContent>
    </div>
  )
}
