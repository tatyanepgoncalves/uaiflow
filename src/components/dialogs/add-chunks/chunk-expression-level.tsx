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
import type { AutocompleteChunksForm } from '@/schemas/ia-chunks-schema'
import { createChunkSchema } from '@/schemas/ia-chunks-schema'
import { cefrLevel } from '@/types/chunks'

interface ChunkExpressionLevelProps {
  cefrLevelValue: string
  errorCefrLevel?: string
  errorExpression?: string
  expression: string
  setCefrLevelValue: (
    value: NonNullable<AutocompleteChunksForm['cefrLevelTarget']>
  ) => void
  setExpression: (value: string) => void
}

export default function ChunkExpressionLevel({
  expression,
  setExpression,
  cefrLevelValue,
  setCefrLevelValue,
  errorExpression,
  errorCefrLevel,
}: ChunkExpressionLevelProps) {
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
    <div className="my-10 grid grid-cols-1 gap-3 sm:grid-cols-12">
      <div className="space-y-1.5 sm:col-span-7">
        <Label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
          Expressão / Chunk Alvo *
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleExpressionChange}
          placeholder="ex: look forward to, hit the nail..."
          value={expression}
        />

        {errorExpression ? (
          <p className="text-destructive text-sm" role="alert">
            {errorExpression}
          </p>
        ) : null}
      </div>

      <div className="min-w-0 space-y-1.5 sm:col-span-5">
        <Label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
          Nível CEFR Estimado
        </Label>
        <Select onValueChange={handleLevelChange} value={cefrLevelValue}>
          <SelectTrigger className="h-11! w-full max-w-none rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 dark:border-white/10 dark:bg-zinc-950/60 dark:text-white">
            <SelectValue placeholder="Selecione o nível" />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-zinc-200 bg-white px-3 py-4 dark:border-zinc-800 dark:bg-zinc-950">
            {cefrLevel.map((level) => (
              <SelectItem
                className="text-xs"
                key={level.value}
                value={level.value}
              >
                {level.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {errorCefrLevel ? (
          <p className="text-destructive text-sm" role="alert">
            {errorCefrLevel}
          </p>
        ) : null}
      </div>
    </div>
  )
}
