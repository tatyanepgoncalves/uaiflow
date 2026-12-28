import type { FormEvent, KeyboardEvent } from 'react'
import { useId, useMemo, useState } from 'react'
import type { FormValues } from '@/helpers/edit-chunk'
import {
  cleanTextOrArray,
  hasText,
  isEqual,
  toInitialValues,
  trimOrNull,
} from '@/helpers/edit-chunk'
import type { UpdateChunkBySlugInput } from '@/schemas/chunks/update-chunk-by-slug-schema'
import type { Chunks } from '@/types/chunks'

interface UseEditChunkFormProps {
  chunk: Chunks
  onSubmit: (body: UpdateChunkBySlugInput) => Promise<unknown>
  onSuccess: () => void
}

function addTextChanges(
  patch: UpdateChunkBySlugInput,
  values: FormValues,
  initial: FormValues
) {
  const expression = values.expression.trim()
  if (hasText(expression) && expression !== initial.expression.trim()) {
    patch.expression = expression
  }

  const phonetic = values.associativePhoneticMethod.trim()
  if (
    hasText(phonetic) &&
    phonetic !== initial.associativePhoneticMethod.trim()
  ) {
    patch.associativePhoneticMethod = phonetic
  }
}

function addBasicChanges(
  patch: UpdateChunkBySlugInput,
  values: FormValues,
  initial: FormValues
) {
  if (values.type !== initial.type) {
    patch.type = values.type
  }

  if (values.cefrLevel !== initial.cefrLevel) {
    patch.cefrLevel = values.cefrLevel
  }
}

function addMeaningAndExplanationChanges(
  patch: UpdateChunkBySlugInput,
  values: FormValues,
  initial: FormValues
) {
  const nextMeaning = cleanTextOrArray(values.meaning)
  const prevMeaning = cleanTextOrArray(initial.meaning)
  if (nextMeaning && !isEqual(nextMeaning, prevMeaning)) {
    patch.meaning = nextMeaning as UpdateChunkBySlugInput['meaning']
  }

  const nextExplanation = cleanTextOrArray(values.explanationContext)
  const prevExplanation = cleanTextOrArray(initial.explanationContext)
  if (!isEqual(nextExplanation, prevExplanation)) {
    patch.explanationContext =
      nextExplanation as UpdateChunkBySlugInput['explanationContext']
  }
}

function addOptionalChanges(
  patch: UpdateChunkBySlugInput,
  values: FormValues,
  initial: FormValues
) {
  const nullableFields = ['grammarPattern', 'commonMistake'] as const
  for (const key of nullableFields) {
    const nextVal = trimOrNull(values[key])
    const prevVal = trimOrNull(initial[key])
    if (nextVal !== prevVal) {
      patch[key] = nextVal
    }
  }

  if (!isEqual(values.contextExamples, initial.contextExamples)) {
    patch.contextExamples =
      values.contextExamples.length > 0 ? values.contextExamples : null
  }
}

function buildUpdateBody(
  values: FormValues,
  initial: FormValues
): UpdateChunkBySlugInput {
  const patch: UpdateChunkBySlugInput = {}
  addTextChanges(patch, values, initial)
  addBasicChanges(patch, values, initial)
  addMeaningAndExplanationChanges(patch, values, initial)
  addOptionalChanges(patch, values, initial)
  return patch
}

export default function useEditChunkForm({
  chunk,
  onSubmit,
  onSuccess,
}: UseEditChunkFormProps) {
  const id = useId()
  const initial = useMemo(() => toInitialValues(chunk), [chunk])
  const [values, setValues] = useState<FormValues>(initial)

  function setField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  // Só bloqueia se um campo obrigatório existia no chunk original e foi esvaziado
  const didClearRequiredField =
    (hasText(initial.expression) && !hasText(values.expression)) ||
    (hasText(initial.associativePhoneticMethod) &&
      !hasText(values.associativePhoneticMethod)) ||
    (hasText(initial.meaning) && !hasText(values.meaning))

  const body = useMemo<UpdateChunkBySlugInput>(
    () => buildUpdateBody(values, initial),
    [values, initial]
  )

  const hasChanges = Object.keys(body).length > 0
  const canSubmit = hasChanges && !didClearRequiredField

  function addContextExample() {
    const text = values.newContextExample.trim()
    if (!text) {
      return
    }

    setValues((prev) => ({
      ...prev,
      newContextExample: '',
      contextExamples: prev.contextExamples.includes(text)
        ? prev.contextExamples
        : [...prev.contextExamples, text],
    }))
  }

  function removeContextExample(indexToRemove: number) {
    setValues((prev) => ({
      ...prev,
      contextExamples: prev.contextExamples.filter(
        (_, idx) => idx !== indexToRemove
      ),
    }))
  }

  function handleContextExampleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      addContextExample()
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!canSubmit) {
      return
    }

    try {
      await onSubmit(body)
      onSuccess()
    } catch {
      // Erro tratado no hook de mutation
    }
  }

  return {
    id,
    values,
    setField,
    body,
    hasChanges,
    didClearRequiredField,
    canSubmit,
    addContextExample,
    removeContextExample,
    handleContextExampleKeyDown,
    handleSubmit,
  }
}
