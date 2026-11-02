import { type ChangeEvent, type FormEvent, useState } from 'react'
import useUpdateChunk from '@/hooks/chunks/use-update-chunk'
import type { Chunks } from '@/types/chunks'
import createChunkDraft from './create-chunk-draft'

interface UseChunkEditorProps {
  chunk: Chunks
  slug: string
}

export default function useChunkEditor({ chunk, slug }: UseChunkEditorProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(() => createChunkDraft(chunk))
  const { isUpdating, updateChunk } = useUpdateChunk(slug)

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
    setDraft((current) => ({ ...current, meaning }))
  }

  function handleUsageContextChange(usageContext: string) {
    setDraft((current) => ({ ...current, usageContext }))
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
        usageContext: draft.usageContext.trim() || null,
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
    handleContextExampleChange,
    handleExampleSentenceChange,
    handleExpressionChange,
    handleMeaningChange,
    handlePhoneticMethodChange,
    handleRemoveContextExample,
    handleSeparabilityChange,
    handleStartEditing,
    handleSubmit,
    handleUsageContextChange,
    isEditing,
    isUpdating,
  }
}
