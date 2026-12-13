import type { ChangeEvent } from 'react'
import { useId } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { AutocompleteChunksForm } from '@/schemas/ia-chunks-schema'
import { createChunkSchema } from '@/schemas/ia-chunks-schema'
import { cefrLevel } from '@/types/chunks'

interface ChunkExpressionLevelProps {
  cefrLevelValue: string
  errorCefrLevel?: string
  errorExpression?: string
  expression: string
  setCefrLevelValue: (
    value: NonNullable<AutocompleteChunksForm['cefrLevelValue']>
  ) => void
  setExpression: (value: string) => void
}

const controlClass =
  'bg-background/80 border-border/80 focus-visible:border-purple-500/50 focus-visible:ring-purple-500/20 text-xs sm:text-sm'

export default function ChunkExpressionLevel({
  expression,
  setExpression,
  cefrLevelValue,
  setCefrLevelValue,
  errorExpression,
  errorCefrLevel,
}: ChunkExpressionLevelProps) {
  const expressionId = useId()
  const levelId = useId()

  const handleExpressionChange = (event: ChangeEvent<HTMLInputElement>) =>
    setExpression(event.target.value)

  const handleLevelChange = (value: string | null) => {
    if (value === null) {
      return
    }

    const selectedLevel = cefrLevel.find((level) => level.value === value)
    if (selectedLevel) {
      const parsedLevel = createChunkSchema.shape.cefrLevel.safeParse(
        selectedLevel.value
      )
      if (parsedLevel.success) {
        setCefrLevelValue(parsedLevel.data)
      }
    }
  }

  return (
    <div className="grid grid-cols-1 gap-3.5 py-1 sm:grid-cols-12">
      <div className="min-w-0 space-y-1.5 sm:col-span-7">
        <Label
          className="text-foreground text-xs font-semibold"
          htmlFor={expressionId}
        >
          Expressão / Chunk Alvo *
        </Label>
        <Input
          aria-invalid={Boolean(errorExpression)}
          className={`${controlClass} h-11 w-full rounded-xl`}
          id={expressionId}
          onChange={handleExpressionChange}
          placeholder="ex: look forward to, hit the nail..."
          value={expression}
        />

        {errorExpression ? (
          <p className="text-destructive text-xs font-medium" role="alert">
            {errorExpression}
          </p>
        ) : null}
      </div>

      <div className="min-w-0 space-y-1.5 sm:col-span-5">
        <Label
          className="text-foreground text-xs font-semibold"
          htmlFor={levelId}
        >
          Nível CEFR Estimado
        </Label>
        <Select onValueChange={handleLevelChange} value={cefrLevelValue}>
          <SelectTrigger
            aria-invalid={Boolean(errorCefrLevel)}
            className={`${controlClass} h-11! w-full rounded-xl`}
            id={levelId}
          >
            <SelectValue placeholder="Selecione o nível" />
          </SelectTrigger>
          <SelectContent className="border-border/90 bg-card rounded-xl">
            {cefrLevel.map((level) => (
              <SelectItem
                className="text-xs sm:text-sm"
                key={level.value}
                value={level.value}
              >
                {level.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {errorCefrLevel ? (
          <p className="text-destructive text-xs font-medium" role="alert">
            {errorCefrLevel}
          </p>
        ) : null}
      </div>
    </div>
  )
}
