import type { UserContextFlow } from '../../../../hooks/contexts/criar-contexto/use-user-context'
import InteressesGrupo from './interesses-grupo'

interface InteressesContentProps {
  flow: UserContextFlow
}

export default function InteressesContent({ flow }: InteressesContentProps) {
  const { hobbiesFlow, topicsFlow } = flow

  return (
    <section className="grid grid-cols-1 items-stretch gap-6 xl:grid-cols-2 xl:gap-8">
      <InteressesGrupo
        addTitle="Adicionar Novo Tema"
        customLabel="Tema"
        customPlaceholder="Ex: Odontologia, Logística, Aviação..."
        customValue={topicsFlow.customTopic}
        description="Selecione os temas que você mais consome, estuda ou precisa no dia a dia."
        id="topics"
        items={topicsFlow.allTopics}
        onAdd={topicsFlow.addCustomTopic}
        onCustomChange={topicsFlow.handleCustomTopicChange}
        onCustomKeyDown={topicsFlow.handleKeyDown}
        onToggle={topicsFlow.toggleTopic}
        selected={topicsFlow.favoriteTopics}
        title="Temas & Conteúdos"
      />

      <InteressesGrupo
        addTitle="Adicionar Novo Hobby"
        customLabel="Hobby"
        customPlaceholder="Ex: Leitura, Esportes, Música..."
        customValue={hobbiesFlow.customHobby}
        description="Conectar a língua a coisas que você ama ativa a dopamina e acelera a plasticidade neural."
        id="hobbies"
        items={hobbiesFlow.allHobbies}
        onAdd={hobbiesFlow.addCustomHobby}
        onCustomChange={hobbiesFlow.handleCustomHobbyChange}
        onCustomKeyDown={hobbiesFlow.handleKeyDownHobby}
        onToggle={hobbiesFlow.toggleHobby}
        selected={hobbiesFlow.favoriteHobbies}
        title="Hobbies & Paixões"
      />
    </section>
  )
}
