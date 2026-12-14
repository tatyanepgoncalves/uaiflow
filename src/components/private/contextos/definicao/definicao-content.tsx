import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { UserContextFlow } from '@/hooks/contexts/criar-contexto/use-user-context'

interface DefinicaoContentProps {
  flow: UserContextFlow
}

export default function DefinicaoContent({ flow }: DefinicaoContentProps) {
  const { description, handleDescriptionChange, handleTitleChange, title } =
    flow

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label
          className="text-card-foreground text-xs font-semibold sm:text-sm"
          htmlFor="title"
        >
          Título de Contexto <span className="text-destructive">*</span>
        </Label>
        <Input
          className="bg-background/80 border-border/80 h-11 rounded-xl text-sm placeholder:text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:placeholder:text-sm"
          id="title"
          onChange={handleTitleChange}
          placeholder="Negociações Rápidas & Alinhamento com Time Australiano"
          required
          value={title}
        />
        <p className="text-muted-foreground text-xs leading-relaxed">
          Dê um título representativo da situação interpessoal ou profissional
          em que você aplicará os chunks.
        </p>
      </div>

      <div className="space-y-2">
        <Label
          className="text-card-foreground text-xs font-semibold sm:text-sm"
          htmlFor="description"
        >
          Descrição do Contexto <span className="text-destructive">*</span>
        </Label>
        <Textarea
          className="bg-background/80 border-border/80 min-h-28 resize-y rounded-xl text-sm leading-relaxed placeholder:text-xs focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 sm:placeholder:text-sm"
          id="description"
          onChange={handleDescriptionChange}
          placeholder="Expressar discordância construtiva sem soar defensivo, participar ativamente de standups matinais..."
          required
          value={description}
        />
        <p className="text-muted-foreground text-xs leading-relaxed">
          Orienta a IA a calibrar termos idiomáticos com maior relevância
          sináptica.
        </p>
      </div>
    </div>
  )
}
