import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { UserContextFlow } from '../hooks/use-user-context'

interface DefinicaoContentProps {
  flow: UserContextFlow
}

export default function DefinicaoContent({ flow }: DefinicaoContentProps) {
  const { description, handleDescriptionChange, handleTitleChange, title } =
    flow

  return (
    <div>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="title">Título de Contexto</Label>
          <Input
            className="placeholder:text-sm"
            id="title"
            onChange={handleTitleChange}
            placeholder="Negociações Rápidas & Alinhamento com Time Australiano"
            value={title}
          />
          <small className="text-description-primary">
            Dê um título representativo da situação interpessoal ou profissional
            em que você aplicará os chunks.
          </small>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="description">Descrição do Contexto</Label>
          <Textarea
            className="placeholder:text-sm"
            id="description"
            onChange={handleDescriptionChange}
            placeholder="Expressar discordância construtiva sem soar defensivo, participar ativamente de standups matinais..."
            value={description}
          />
          <small className="text-description-primary">
            Orienta a IA a calibrar termos idiomáticos com maior relevância
            sinóptica.
          </small>
        </div>
      </div>
    </div>
  )
}
