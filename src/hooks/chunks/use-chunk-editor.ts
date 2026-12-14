import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import type { MicroCollocationDraft } from '@/components/private/acervo/chunk-detail/create-chunk-draft'
import createChunkDraft from '@/components/private/acervo/chunk-detail/create-chunk-draft'
import useAutocompleteChunk from '@/hooks/chunks/use-autocomplete-chunk'
import useUpdateChunk from '@/hooks/chunks/use-update-chunk'
import type { Chunks } from '@/types/chunks'

const chunkTypes = [
  'COLLOCATION',
  'IDIOM',
  'PHRASAL VERB',
  'FIXED PHRASE',
  'CHUNK',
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
    setMicroCollocations: (microCollocations) => {
      setDraft((current) => ({
        ...current,
        microCollocations: (microCollocations ?? []).map(
          (microCollocation, index) => ({
            ...microCollocation,
            category: microCollocation.category ?? '',
            id: `autocomplete-micro-collocation-${index}-${crypto.randomUUID()}`,
          })
        ),
      }))
    },
    setUsageContext: (usageContext) => {
      setDraft((current) => ({ ...current, usageContext: usageContext ?? '' }))
    },
    setVisuospatialAnchor: (visuospatialAnchor) => {
      setDraft((current) => ({
        ...current,
        visuospatialAnchor: visuospatialAnchor ?? '',
      }))
    },
  })

  function handleAutocomplete() {
    const type =
      chunkTypes.find((chunkType) => chunkType === chunk.type) ?? 'CHUNK'
    const cefrLevel =
      cefrLevels.find((level) => level === chunk.cefrLevel) ?? 'A2'

    onGenerate({
      ...autocompleteForm.getValues(),
      cefrLevelValue: cefrLevel,
      expression: draft.expression,
      type,
    })
  }

  function handleExpressionChange(event: ChangeEvent<HTMLInputElement>) {
    setDraft((current) => ({ ...current, expression: event.target.value }))
  }

  function handlePhoneticMethodChange(event: ChangeEvent<HTMLInputElement>) {
    setDraft((current) => ({
      ...current,
      associativePhoneticMethod: event.target.value,
    }))
  }

  function handleSeparabilityChange(value: string | null) {
    if (value === null) {
      return
    }

    setDraft((current) => ({
      ...current,
      isSeparable: value === 'Separável',
    }))
  }

  function handleMeaningChange(meaning: string) {
    setDraft((current) => ({ ...current, meaning: [meaning] }))
  }

  function handleUsageContextChange(usageContext: string) {
    setDraft((current) => ({ ...current, usageContext }))
  }

  function handleVisuospatialAnchorChange(visuospatialAnchor: string) {
    setDraft((current) => ({ ...current, visuospatialAnchor }))
  }

  function handleMicroCollocationChange(
    index: number,
    field: keyof Omit<MicroCollocationDraft, 'id'>,
    value: string
  ) {
    setDraft((current) => ({
      ...current,
      microCollocations: current.microCollocations.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    }))
  }

  function handleAddMicroCollocation() {
    setDraft((current) => ({
      ...current,
      microCollocations: [
        ...current.microCollocations,
        {
          category: '',
          example: '',
          frequency: '',
          id: crypto.randomUUID(),
          pattern: '',
        },
      ],
    }))
  }

  function handleRemoveMicroCollocation(index: number) {
    setDraft((current) => ({
      ...current,
      microCollocations: current.microCollocations.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }))
  }

  function handleExampleSentenceChange(exampleSentence: string) {
    setDraft((current) => ({ ...current, exampleSentence }))
  }

  function handleContextExampleChange(index: number, text: string) {
    setDraft((current) => ({
      ...current,
      contextExamples: current.contextExamples.map((example, i) =>
        i === index ? { ...example, text } : example
      ),
    }))
  }

  function handleAddContextExample() {
    setDraft((current) => ({
      ...current,
      contextExamples: [
        ...current.contextExamples,
        { id: crypto.randomUUID(), text: '' },
      ],
    }))
  }

  function handleRemoveContextExample(index: number) {
    setDraft((current) => ({
      ...current,
      contextExamples: current.contextExamples.filter((_, i) => i !== index),
    }))
  }

  function handleStartEditing() {
    setDraft(createChunkDraft(chunk))
    setIsEditing(true)
  }

  function cancelEditing() {
    setDraft(createChunkDraft(chunk))
    setIsEditing(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const contextExamples = draft.contextExamples
      .map((example) => example.text.trim())
      .filter(Boolean)

    updateChunk(
      {
        associativePhoneticMethod: draft.associativePhoneticMethod,
        contextExamples: contextExamples.length > 0 ? contextExamples : null,
        exampleSentence: draft.exampleSentence,
        expression: draft.expression,
        isSeparable: draft.isSeparable,
        meaning: draft.meaning,
        microCollocations:
          draft.microCollocations.length > 0
            ? draft.microCollocations.map(({ id: _id, ...item }) => ({
                ...item,
                category: item.category || undefined,
              }))
            : null,
        usageContext: draft.usageContext.trim() || null,
        visuospatialAnchor: draft.visuospatialAnchor.trim() || null,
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
    handleAddMicroCollocation,
    handleAutocomplete,
    handleContextExampleChange,
    handleExampleSentenceChange,
    handleExpressionChange,
    handleMeaningChange,
    handleMicroCollocationChange,
    handlePhoneticMethodChange,
    handleRemoveContextExample,
    handleRemoveMicroCollocation,
    handleSeparabilityChange,
    handleStartEditing,
    handleSubmit,
    handleUsageContextChange,
    handleVisuospatialAnchorChange,
    isEditing,
    isGenerating,
    isUpdating,
  }
}
