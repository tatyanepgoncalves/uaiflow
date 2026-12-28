import { cn } from 'cn'
import type { ChangeEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { EditChunkFormState } from '@/helpers/edit-chunk'
import { CEFR_LEVELS, CHUNK_TYPES } from '@/lib/types'
import type { Chunks } from '@/types/chunks'

interface BlockIdentificacaoClassificacaoProps {
  fieldControlClass: string
  fieldId: (name: string) => string
  setField: (field: keyof EditChunkFormState, value: unknown) => void
  state: EditChunkFormState
}

export default function BlockIdentificacaoClassificacao({
  fieldId,
  fieldControlClass,
  setField,
  state,
}: BlockIdentificacaoClassificacaoProps) {
  const handleExpressionChange = (e: ChangeEvent<HTMLInputElement>) => {
    setField('expression', e.target.value)
  }

  const handleTypeChange = (value: Chunks['type'] | null) => {
    setField('type', value)
  }

  const handleCefrLevelChange = (value: string | null) => {
    setField('cefrLevel', value)
  }

  const handleAssociativePhoneticMethodChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setField('associativePhoneticMethod', e.target.value)
  }

  return (
    <section className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor={fieldId('expression')}>Expressão</Label>
        <Input
          className={fieldControlClass}
          id={fieldId('expression')}
          onChange={handleExpressionChange}
          value={state.expression}
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor={fieldId('type')}>Tipo</Label>
          <Select onValueChange={handleTypeChange} value={state.type}>
            <SelectTrigger className={fieldControlClass} id={fieldId('type')}>
              <SelectValue placeholder="Selecione o tipo" />
            </SelectTrigger>
            <SelectContent>
              {CHUNK_TYPES.map((item) => (
                <SelectItem key={item.value} value={item.label}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={fieldId('cefr')}>Nível CEFR</Label>
          <Select
            onValueChange={handleCefrLevelChange}
            value={state.cefrLevel ?? ''}
          >
            <SelectTrigger className={fieldControlClass} id={fieldId('cefr')}>
              <SelectValue placeholder="Não definido" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Não definido</SelectItem>
              {CEFR_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={fieldId('phonetic')}>
            Método fonético associativo
          </Label>
          <Input
            className={cn(fieldControlClass, 'h-9')}
            id={fieldId('phonetic')}
            onChange={handleAssociativePhoneticMethodChange}
            value={state.associativePhoneticMethod}
          />
        </div>
      </div>
    </section>
  )
}
