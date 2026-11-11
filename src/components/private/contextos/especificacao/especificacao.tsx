import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import ButtonTabs from '../button-tabs'

interface EspecificacaoProps {
  description: string
  handleBackTab?: () => void
  handleDescriptionChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  handleNextTab?: () => void
  handleTitleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  isLastTab: boolean
  isNextDisabled: boolean
  title: string
}

export default function Especificacao({
  description,
  handleBackTab,
  handleDescriptionChange,
  handleNextTab,
  handleTitleChange,
  isLastTab,
  isNextDisabled,
  title,
}: EspecificacaoProps) {
  return (
    <div className="flex flex-col lg:space-y-2 min-[1600px]:space-y-6">
      {/* Cabeçalho da Etapa */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="font-bold text-[#551EE7] text-xs dark:text-[#a388ff]">
            1
          </span>
        </div>
        <div>
          <h3 className="font-bold font-heading text-base text-zinc-900 sm:text-lg dark:text-zinc-100">
            Especificação de contexto
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Escolha um idioma existente ou cadastre um novo abaixo.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label
            className="text-xs text-zinc-700 dark:text-zinc-300"
            htmlFor="context-title"
          >
            Título do contexto
          </Label>
          <Input
            className="h-10 border-zinc-200 bg-white text-sm text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            id="context-title"
            maxLength={100}
            onChange={handleTitleChange}
            placeholder="Ex: Inglês para viagens"
            required
            value={title}
          />
        </div>
        <div className="space-y-1.5">
          <Label
            className="text-xs text-zinc-700 dark:text-zinc-300"
            htmlFor="context-description"
          >
            Descrição
          </Label>
          <Textarea
            className="min-h-10 resize-y border-zinc-200 bg-white text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            id="context-description"
            maxLength={500}
            onChange={handleDescriptionChange}
            placeholder="Descreva o objetivo deste contexto de aprendizagem."
            value={description}
          />
        </div>
      </div>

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
