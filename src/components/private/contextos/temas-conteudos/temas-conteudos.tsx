import { CircleCheck, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import BadgeOption from '../badge-option'
import ButtonTabs from '../button-tabs'

interface TemasConteudosProps {
  addCustomTopic: () => void

  allTopics: string[]
  customTopic: string
  favoriteTopics: string[]
  handleBackTab?: () => void
  handleCustomTopicChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void
  handleNextTab?: () => void
  isLastTab: boolean
  isNextDisabled: boolean
  toggleTopic: (topic: string) => void
}

export default function TemasConteudos({
  addCustomTopic,
  allTopics,

  customTopic,
  favoriteTopics,
  toggleTopic,
  handleKeyDown,
  handleCustomTopicChange,
  handleBackTab,
  handleNextTab,
  isNextDisabled,
  isLastTab,
}: TemasConteudosProps) {
  return (
    <div className="space-y-4">
      {/* CABEÇALHO */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="font-bold text-[#551EE7] text-xs dark:text-[#a388ff]">
            4
          </span>
        </div>
        <div>
          <h3 className="font-bold font-heading text-base text-zinc-900 sm:text-lg dark:text-zinc-100">
            Quais temas você mais consome, estuda ou precisa no dia a dia?
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Selecione os tópicos para que os blocos lexicais e exemplos sejam
            relevantes para sua rotina.
          </p>
        </div>
      </div>

      {/* Lista de Botões (Predefinidos + Customizados) */}
      <div className="flex flex-wrap gap-2">
        {allTopics.map((topic) => (
          <BadgeOption
            Icon={CircleCheck}
            isSelected={favoriteTopics.includes(topic)}
            key={topic}
            onToggle={toggleTopic}
            topic={topic}
          />
        ))}
      </div>

      {/* Input de Novo Tema */}
      <section className="space-y-3 rounded-xl border border-zinc-200 border-dashed bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Plus className="h-4 w-4 text-[#551EE7] dark:text-[#a388ff]" />
          <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
            Adicionar Novo Temas
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-10">
            <Label className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Tema
            </Label>

            <Input
              className="mt-1 h-10 w-full rounded-xl border-zinc-200 bg-white pl-3 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] sm:text-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
              onChange={handleCustomTopicChange}
              onKeyDown={handleKeyDown}
              placeholder="Adicionar outro tema específico (ex: Odontologia, Logística, Aviação...)"
              type="text"
              value={customTopic}
            />
          </div>

          <div className="flex items-end sm:col-span-2">
            <Button
              className="h-10 w-full bg-[#551EE7] font-semibold text-white text-xs hover:bg-[#4412c9] dark:bg-[#551EE7] dark:hover:bg-[#6833ff]"
              disabled={!customTopic.trim()}
              onClick={addCustomTopic}
              type="button"
            >
              Adicionar
            </Button>
          </div>
        </div>
      </section>

      <Separator />

      <ButtonTabs
        handleBackTab={handleBackTab}
        handleNextTab={handleNextTab}
        isLastTab={isLastTab}
        isNextDisabled={isNextDisabled}
      />
    </div>
  )
}
