import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cefrLevel } from '@/types/chunks'

interface ChunkExpressionLevelProps {
  cefrLevelValue: string
  expression: string
  setCefrLevelValue: (value: string) => void
  setExpression: (value: string) => void
}

export default function ChunkExpressionLevel({
  expression,
  setExpression,
  cefrLevelValue,
  setCefrLevelValue,
}: ChunkExpressionLevelProps) {
  return (
    <div className="my-10 grid grid-cols-1 gap-3 sm:grid-cols-12">
      <div className="space-y-1.5 sm:col-span-7">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Expressão / Chunk Alvo *
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={(e) => setExpression(e.target.value)}
          placeholder="ex: look forward to, hit the nail..."
          value={expression}
        />
      </div>

      <div className="min-w-0 space-y-1.5 sm:col-span-5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Nível CEFR Estimado
        </Label>
        <Select
          onValueChange={(value) => {
            if (value !== null) {
              setCefrLevelValue(value)
            }
          }}
          value={cefrLevelValue}
        >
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
      </div>
    </div>
  )
}
