import type { ChangeEvent } from 'react'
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
        onChange={(e) => setMeaning(e.target.value)}
        placeholder="ex: esperar ansiosamente por algo no futuro com alegria"
        value={meaning}
      />

      <FormField
        error={errorAssociativePhoneticMethod}
        label="Método Fonético Associativo *"
        onChange={(e) => setAssociativePhoneticMethod(e.target.value)}
        placeholder="Informe a associação fonética para memorizar a expressão"
        value={associativePhoneticMethod}
      />

      <FormField
        error={errorCognitiveTip}
        label="Explicação Contextual *"
        onChange={(e) => setCognitiveTip(e.target.value)}
        placeholder="Explicação contextual da expressão"
        value={cognitiveTip}
      />

      <FormField
        as="textarea"
        error={errorContextPhrase}
        hint="Destaque com colchetes ou aspas"
        label="Frase de Contexto / Exemplo Prático *"
        onChange={(e) => setContextPhrase(e.target.value)}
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
        onChange={(e) => setGrammarPattern(e.target.value)}
        placeholder="ex: Exige verbo no gerúndio (-ing) pós-preposição: look forward to seeing"
        value={grammarPattern}
      />

      <FormField
        error={errorCommonMistake}
        label="Erro comum (opcional)"
        onChange={(e) => setCommonMistake(e.target.value)}
        placeholder="ex: descrição do erro comum"
        value={commonMistake}
      />
    </>
  )
}
