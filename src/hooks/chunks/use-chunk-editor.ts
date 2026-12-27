import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import createChunkDraft from '@/components/private/acervo/chunk-detail/create-chunk-draft'
import useAutocompleteChunk from '@/hooks/chunks/use-autocomplete-chunk'
import useUpdateChunk from '@/hooks/chunks/use-update-chunk'
import type { Chunks } from '@/types/chunks'

const chunkTypes = [
  'COLLOCATION',
  'IDIOM',
  'PHRASAL VERB',
  'FIXED PHRASE',
] as const

const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

interface UseChunkEditorProps {
  chunk: Chunks
  slug: string
}

export default function useChunkEditor({ chunk, slug }: UseChunkEditorProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(() => createChunkDraft(chunk))
  const { isUpdating, updateChunk } = useUpdateChunk(slug)
  const {
    form: autocompleteForm,
    isGenerating,
    onGenerate,
  } = useAutocompleteChunk(chunk.language.id, {
    setAssociativePhoneticMethod: (associativePhoneticMethod) => {
      setDraft((current) => ({ ...current, associativePhoneticMethod }))
    },
    setContextExamples: (contextExamples) => {
      setDraft((current) => ({
        ...current,
        contextExamples: (contextExamples ?? []).map((text) => ({
          id: crypto.randomUUID(),
          text,
        })),
      }))
    },
    setContextPhrase: (exampleSentence) => {
      setDraft((current) => ({ ...current, exampleSentence }))
    },
    setIsSeparable: (isSeparable) => {
      setDraft((current) => ({ ...current, isSeparable }))
    },
    setMeaning: (meaning) => {
      setDraft((current) => ({
        ...current,
        meaning: Array.isArray(meaning) ? meaning : [meaning ?? ''],
      }))
    },
  })

  const handleAutocomplete = () => {
    const type =
      chunkTypes.find((chunkType) => chunkType === chunk.type) ?? 'COLLOCATION'
    const cefrLevel =
      cefrLevels.find((level) => level === chunk.cefrLevel) ?? 'A2'

    onGenerate({
      ...autocompleteForm.getValues(),
      cefrLevelValue: cefrLevel,
      expression: draft.expression,
      type,
    })
  }

  const handleExpressionChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft((current) => ({ ...current, expression: event.target.value }))
  }

  const handlePhoneticMethodChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft((current) => ({
      ...current,
      associativePhoneticMethod: event.target.value,
    }))
  }

  const handleMeaningChange = (meaning: string) => {
    setDraft((current) => ({ ...current, meaning: [meaning] }))
  }

  const handleUsageContextChange = (usageContext: string) => {
    setDraft((current) => ({ ...current, usageContext }))
  }

  const handleExampleSentenceChange = (exampleSentence: string) => {
    setDraft((current) => ({ ...current, exampleSentence }))
  }

  const handleContextExampleChange = (index: number, text: string) => {
    setDraft((current) => ({
      ...current,
      contextExamples: current.contextExamples.map((example, i) =>
        i === index ? { ...example, text } : example
      ),
    }))
  }

  const handleAddContextExample = () => {
    setDraft((current) => ({
      ...current,
      contextExamples: [
        ...current.contextExamples,
        { id: crypto.randomUUID(), text: '' },
      ],
    }))
  }

  const handleRemoveContextExample = (index: number) => {
    setDraft((current) => ({
      ...current,
      contextExamples: current.contextExamples.filter((_, i) => i !== index),
    }))
  }

  const handleStartEditing = () => {
    setDraft(createChunkDraft(chunk))
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setDraft(createChunkDraft(chunk))
    setIsEditing(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const contextExamples = draft.contextExamples
      .map((example) => example.text.trim())
      .filter(Boolean)

    updateChunk(
      {
        associativePhoneticMethod: draft.associativePhoneticMethod,
        contextExamples: contextExamples.length > 0 ? contextExamples : null,
        expression: draft.expression,
        meaning: draft.meaning,
      },
      {
        onSuccess: () => setIsEditing(false),
      }
    )
  }

  return {
    cancelEditing,
    draft,
    handleAddContextExample,
    handleAutocomplete,
    handleContextExampleChange,
    handleExampleSentenceChange,
    handleExpressionChange,
    handleMeaningChange,
    handlePhoneticMethodChange,
    handleRemoveContextExample,

    handleStartEditing,
    handleSubmit,
    handleUsageContextChange,
    isEditing,
    isGenerating,
    isUpdating,
  }
}
