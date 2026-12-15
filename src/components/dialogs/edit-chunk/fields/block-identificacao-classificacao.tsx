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

  const handleIsSeparableChange = (value: string | null) => {
    setField('isSeparable', value === '' ? null : value === 'true')
  }

  return (
    <section className="space-y-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40">
      <div className="space-y-1.5">
        <Label htmlFor={fieldId('expression')}>Expressão</Label>
        <Input
          className={fieldControlClass}
          id={fieldId('expression')}
          onChange={handleExpressionChange}
          value={state.expression}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor={fieldId('type')}>Tipo</Label>
          <Select onValueChange={handleTypeChange} value={state.type}>
            <SelectTrigger className={fieldControlClass} id={fieldId('type')}>
              <SelectValue placeholder="Selecione o tipo" />
            </SelectTrigger>
            <SelectContent>
              {CHUNK_TYPES.map((item) => (
                <SelectItem key={item.value} value={item.value}>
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
          <Label htmlFor={fieldId('separable')}>Separável</Label>
          <Select
            onValueChange={handleIsSeparableChange}
            value={state.isSeparable === null ? '' : String(state.isSeparable)}
          >
            <SelectTrigger
              className={fieldControlClass}
              id={fieldId('separable')}
            >
              <SelectValue placeholder="Não definido" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Não definido</SelectItem>
              <SelectItem value="true">Sim</SelectItem>
              <SelectItem value="false">Não</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  )
}
