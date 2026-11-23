import type { ChangeEvent } from 'react'
import { useCallback } from 'react'
import type { MicroCollocationDraft } from '../types'
import { FormField } from './form-field'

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
  isSeparable: boolean
  meaning: string
  microCollocations: MicroCollocationDraft[]
  setAssociativePhoneticMethod: (value: string) => void
  setCognitiveTip: (value: string) => void
  setCommonMistake: (value: string) => void
  setContextExamples: (value: string[]) => void
  setContextPhrase: (value: string) => void
  setGrammarPattern: (value: string) => void
  setIsSeparable: (value: boolean) => void
  setMeaning: (value: string) => void
  setMicroCollocations: (value: MicroCollocationDraft[]) => void
  setUsageContext: (value: string) => void
  setVisuospatialAnchor: (value: string) => void
  usageContext: string
  visuospatialAnchor: string
}

export default function AddChunksInputs({
  associativePhoneticMethod,
  setAssociativePhoneticMethod,
  meaning,
  setMeaning,
  contextExamples,
  setContextExamples,
  errorContextExamples,
  contextPhrase,
  setContextPhrase,
  errorContextPhrase,
  cognitiveTip,
  setCognitiveTip,
  errorCognitiveTip,
  grammarPattern,
  setGrammarPattern,
  errorGrammarPattern,
  commonMistake,
  setCommonMistake,
  errorCommonMistake,
  errorMeaning,
  errorAssociativePhoneticMethod,
}: AddChunksInputsProps) {
  const handleMeaningChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setMeaning(event.target.value)
    },
    [setMeaning]
  )

  const handleAssociativePhoneticMethodChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setAssociativePhoneticMethod(event.target.value)
    },
    [setAssociativePhoneticMethod]
  )

  const handleCognitiveTipChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setCognitiveTip(event.target.value)
    },
    [setCognitiveTip]
  )

  const handleContextPhraseChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      setContextPhrase(event.target.value)
    },
    [setContextPhrase]
  )

  const handleGrammarPatternChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setGrammarPattern(event.target.value)
    },
    [setGrammarPattern]
  )

  const handleCommonMistakeChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setCommonMistake(event.target.value)
    },
    [setCommonMistake]
  )

  // Helper para conversão de textarea de exemplos em array
  const handleContextExamplesChange = (
    event: ChangeEvent<HTMLTextAreaElement>
  ) => {
    const lines = event.target.value.split('\n').filter((v): v is string => !!v)
    setContextExamples(lines)
  }

  return (
    <>
      <FormField
        error={errorMeaning}
        label="Significado / Tradução Explicativa *"
        onChange={handleMeaningChange}
        placeholder="ex: esperar ansiosamente por algo no futuro com alegria"
        value={meaning}
      />

      <FormField
        error={errorAssociativePhoneticMethod}
        label="Método Fonético Associativo *"
        onChange={handleAssociativePhoneticMethodChange}
        placeholder="Informe a associação fonética para memorizar a expressão"
        value={associativePhoneticMethod}
      />

      <FormField
        error={errorCognitiveTip}
        label="Explicação Contextual *"
        onChange={handleCognitiveTipChange}
        placeholder="Explicação contextual da expressão"
        value={cognitiveTip}
      />

      <FormField
        as="textarea"
        error={errorContextPhrase}
        hint="Destaque com colchetes ou aspas"
        label="Frase de Contexto / Exemplo Prático *"
        onChange={handleContextPhraseChange}
        placeholder="ex: I am really looking forward to hearing your feedback..."
        value={contextPhrase}
      />

      <FormField
        as="textarea"
        error={errorContextExamples}
        hint="Destaque com colchetes ou aspas"
        label="Frases dentro do contexto do usuário *"
        onChange={handleContextExamplesChange}
        placeholder="ex: I am really looking forward to hearing your feedback..."
        value={contextExamples.join('\n')}
      />

      <FormField
        error={errorGrammarPattern}
        label="Padrão Gramatical (opcional)"
        onChange={handleGrammarPatternChange}
        placeholder="ex: Exige verbo no gerúndio (-ing) pós-preposição: look forward to seeing"
        value={grammarPattern}
      />

      <FormField
        error={errorCommonMistake}
        label="Erro comum (opcional)"
        onChange={handleCommonMistakeChange}
        placeholder="ex: descrição do erro comum"
        value={commonMistake}
      />
    </>
  )
}
