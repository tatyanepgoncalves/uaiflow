import { Briefcase } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { useId } from 'react'
import { Textarea } from '@/components/ui/textarea'

const fieldClass =
  'bg-surface-container border-transparent focus-visible:ring-2'

interface ChunkMeaningProps {
  isEditing: boolean
  isUpdating: boolean
  meaning: string | string[]
  onMeaningChange: (meaning: string) => void
  onUsageContextChange: (usageContext: string) => void
  usageContext: string | null
}

export default function ChunkMeaning({
  isEditing,
  isUpdating,
  meaning,
  onMeaningChange,
  onUsageContextChange,
  usageContext,
}: ChunkMeaningProps) {
  const id = useId()
  const meaningText = Array.isArray(meaning) ? meaning.join('\n') : meaning

  function handleMeaningChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onMeaningChange(event.target.value)
  }

  function handleUsageContextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    onUsageContextChange(event.target.value)
  }

  return (
    <section
      aria-label="Significado e uso"
      className="space-y-4 whitespace-pre-wrap"
    >
      {isEditing ? (
        <div className="space-y-1.5">
          <label
            className="text-heading-primary text-sm font-medium"
            htmlFor={`${id}-meaning`}
          >
            Significado essencial
          </label>
          <Textarea
            className={`${fieldClass} text-base`}
            disabled={isUpdating}
            id={`${id}-meaning`}
            onChange={handleMeaningChange}
            required
            value={meaningText}
          />
        </div>
      ) : (
        <p className="text-heading-primary text-md font-medium whitespace-pre-wrap">
          {meaningText}
        </p>
      )}

      {isEditing ? (
        <div className="space-y-1.5">
          <label
            className="text-heading-primary text-sm font-medium"
            htmlFor={`${id}-usage`}
          >
            Uso corporativo
          </label>
          <Textarea
            className={`${fieldClass} text-sm`}
            disabled={isUpdating}
            id={`${id}-usage`}
            onChange={handleUsageContextChange}
            placeholder="Descreva o uso deste chunk no contexto profissional (opcional)"
            value={usageContext ?? ''}
          />
        </div>
      ) : (
        <div className="bg-card flex items-start gap-3 rounded-2xl p-4">
          <Briefcase
            aria-hidden="true"
            className="text-description-secondary mt-0.5 size-4 shrink-0"
          />
          <p className="text-description-primary text-sm leading-relaxed">
            <strong className="text-heading-primary font-semibold">
              Uso corporativo:
            </strong>{' '}
            {usageContext || 'Nenhum detalhe de uso profissional cadastrado.'}
          </p>
        </div>
      )}
    </section>
  )
}
