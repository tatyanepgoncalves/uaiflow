import type { ChangeEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface AddChunksInputsProps {
  associativePhoneticMethod: string
  cognitiveTip: string
  commonMistake: string
  contextExamples: string[]
  contextPhrase: string
  errorAssociativePhoneticMethod?: string
  errorCognitiveTip?: string
  errorCommonMistake?: string
  errorContextExamples?: string
  errorContextPhrase?: string
  errorGrammarPattern?: string
  errorMeaning?: string
  grammarPattern: string
  meaning: string
  setAssociativePhoneticMethod: (value: string) => void
  setCognitiveTip: (value: string) => void
  setCommonMistake: (value: string) => void
  setContextExamples: (value: string[]) => void
  setContextPhrase: (value: string) => void
  setGrammarPattern: (value: string) => void
  setMeaning: (value: string) => void
}

export default function AddChunksInputs({
  associativePhoneticMethod,
  setAssociativePhoneticMethod,
  setMeaning,
  meaning,
  setContextExamples,
  errorContextExamples,
  contextExamples,
  setContextPhrase,
  errorCommonMistake,
  errorGrammarPattern,
  contextPhrase,
  setCognitiveTip,
  cognitiveTip,
  errorCognitiveTip,
  errorContextPhrase,
  errorMeaning,
  errorAssociativePhoneticMethod,
  grammarPattern,
  setGrammarPattern,
  commonMistake,
  setCommonMistake,
}: AddChunksInputsProps) {
  const handleAssociativePhoneticMethodChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => setAssociativePhoneticMethod(event.target.value)
  const handleMeaningChange = (event: ChangeEvent<HTMLInputElement>) =>
    setMeaning(event.target.value)
  const handleContextPhraseChange = (event: ChangeEvent<HTMLTextAreaElement>) =>
    setContextPhrase(event.target.value)
  const handleCognitiveTipChange = (event: ChangeEvent<HTMLInputElement>) =>
    setCognitiveTip(event.target.value)
  const handleGrammarPatternChange = (event: ChangeEvent<HTMLInputElement>) =>
    setGrammarPattern(event.target.value)
  const handleCommonMistakeChange = (event: ChangeEvent<HTMLInputElement>) =>
    setCommonMistake(event.target.value)
  const handleContextExamplesChange = (
    event: ChangeEvent<HTMLTextAreaElement>
  ) =>
    setContextExamples(
      event.target.value.split('\n').filter((v): v is string => !!v)
    )

  return (
    <>
      {/* Significado */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Significado / Tradução Explicativa *
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleMeaningChange}
          placeholder="ex: esperar ansiosamente por algo no futuro com alegria"
          value={meaning}
        />
        {errorMeaning ? (
          <p className="text-destructive text-sm" role="alert">
            {errorMeaning}
          </p>
        ) : null}
      </div>

      {/* Método Fonético Associativo */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Método Fonético Associativo *
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleAssociativePhoneticMethodChange}
          placeholder="Informe a associação fonética para memorizar a expressão"
          value={associativePhoneticMethod}
        />
        {errorAssociativePhoneticMethod ? (
          <p className="text-destructive text-sm" role="alert">
            {errorAssociativePhoneticMethod}
          </p>
        ) : null}
      </div>

      {/* Explicação Contextual */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Explicação Contextual *
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleCognitiveTipChange}
          placeholder="Explicação contextual da expressão"
          value={cognitiveTip}
        />

        {errorCognitiveTip ? (
          <p className="text-destructive text-sm" role="alert">
            {errorCognitiveTip}
          </p>
        ) : null}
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
          onChange={handleContextPhraseChange}
          placeholder="ex: I am really looking forward to hearing your feedback..."
          value={contextPhrase}
        />
        {errorContextPhrase ? (
          <p className="text-destructive text-sm" role="alert">
            {errorContextPhrase}
          </p>
        ) : null}
      </div>

      {/* Frases de Exemplos de Contexto */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
            Frases dentro do contexto do usuário *
          </Label>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
            Destaque com colchetes ou aspas
          </span>
        </div>
        <Textarea
          className="min-h-20 resize-none rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleContextExamplesChange}
          placeholder="ex: I am really looking forward to hearing your feedback..."
          value={contextExamples.join('\n')}
        />
        {errorContextExamples ? (
          <p className="text-destructive text-sm" role="alert">
            {errorContextExamples}
          </p>
        ) : null}
      </div>

      {/* Padrão Gramatical */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Padrão Gramatical (opcional)
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleGrammarPatternChange}
          placeholder="ex: Exige verbo no gerúndio (-ing) pós-preposição: look forward to seeing"
          value={grammarPattern}
        />

        {errorGrammarPattern ? (
          <p className="text-destructive text-sm" role="alert">
            {errorGrammarPattern}
          </p>
        ) : null}
      </div>

      {/* Erro comum */}
      <div className="space-y-1.5">
        <Label className="font-semibold text-xs text-zinc-700 dark:text-zinc-300">
          Erro comum (opcional)
        </Label>
        <Input
          className="h-11 rounded-xl border-zinc-200 bg-zinc-50/50 text-xs text-zinc-900 focus-visible:ring-1 focus-visible:ring-[#551EE7] dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
          onChange={handleCommonMistakeChange}
          placeholder="ex: descrição do erro comum"
          value={commonMistake}
        />

        {errorCommonMistake ? (
          <p className="text-destructive text-sm" role="alert">
            {errorCommonMistake}
          </p>
        ) : null}
      </div>
    </>
  )
}
