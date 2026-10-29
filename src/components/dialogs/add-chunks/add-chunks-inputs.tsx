import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface AddChunksInputsProps {
  cognitiveTip: string
  contextPhrase: string
  meaning: string
  setCognitiveTip: (value: string) => void
  setContextPhrase: (value: string) => void
  setMeaning: (value: string) => void
}

export default function AddChunksInputs({
  setMeaning,
  meaning,
  setContextPhrase,
  contextPhrase,
  setCognitiveTip,
  cognitiveTip,
}: AddChunksInputsProps) {
  return (
    <>
      {/* Significado */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Significado / Tradução Explicativa *
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={(e) => setMeaning(e.target.value)}
          placeholder="ex: esperar ansiosamente por algo no futuro com alegria"
          value={meaning}
        />
      </div>

      {/* Frase de Contexto */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
            Frase de Contexto / Exemplo Prático *
          </Label>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
            Destaque com colchetes ou aspas
          </span>
        </div>
        <Textarea
          className="min-h-20 resize-none rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={(e) => setContextPhrase(e.target.value)}
          placeholder="ex: I am really looking forward to hearing your feedback..."
          value={contextPhrase}
        />
      </div>

      {/* Dica Cognitiva */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Dica Cognitiva / Nota Gramatical (opcional)
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={(e) => setCognitiveTip(e.target.value)}
          placeholder="ex: Exige verbo no gerúndio (-ing) pós-preposição: look forward to seeing"
          value={cognitiveTip}
        />
      </div>
    </>
  )
}
