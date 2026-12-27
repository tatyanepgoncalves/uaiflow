import { useEffect, useRef, useState } from 'react'
import type { MicroCollocationDraft } from '@/components/dialogs/add-chunks/types'
import { toast } from '@/components/ui/toast'
import useAutocompleteChunk from '@/hooks/chunks/use-autocomplete-chunk'
import useCreateChunk from '@/hooks/chunks/use-create-chunk'
import type { AutocompleteChunksForm } from '@/schemas/ia-chunks-schema'

interface UseAddChunkProps {
  languageId: string
  userContextSlug: string
}

export default function useAddChunk({
  languageId,
  userContextSlug,
}: UseAddChunkProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedType, setSelectedType] =
    useState<AutocompleteChunksForm['type']>('COLLOCATION')
  const [expression, setExpression] = useState('')
  const [cefrLevelValue, setCefrLevelValue] = useState('A2')
  const [meaning, setMeaning] = useState('')
  const [cognitiveTip, setCognitiveTip] = useState('')
  const [associativePhoneticMethod, setAssociativePhoneticMethod] = useState('')
  const [grammarPattern, setGrammarPattern] = useState('')
  const [commonMistake, setCommonMistake] = useState('')
  const [isSeparable, setIsSeparable] = useState(false)
  const [usageContext, setUsageContext] = useState('')
  const [visuospatialAnchor, setVisuospatialAnchor] = useState('')
  const [microCollocations, setMicroCollocations] = useState<
    MicroCollocationDraft[]
  >([])
  const [resetVersion, setResetVersion] = useState(0)
  const [contextExamples, setContextExamples] = useState<string[]>([])

  const { form: createChunkForm, onSubmit } = useCreateChunk(
    userContextSlug,
    languageId,
    () => {
      setIsOpen(false)
      setResetVersion((version) => version + 1)
    }
  )

  const {
    form: formAutocomplete,
    onGenerate: onGenerateAutocomplete,
    isGenerating,
  } = useAutocompleteChunk(userContextSlug, {
    setAssociativePhoneticMethod: (value) => {
      setAssociativePhoneticMethod(value)
      createChunkForm.setValue('associativePhoneticMethod', value)
    },
    setCefrLevelValue: (value) => {
      setCefrLevelValue(value)
      createChunkForm.setValue('cefrLevel', value)
    },
    setCognitiveTip: (value) => {
      setCognitiveTip(value)
      createChunkForm.setValue('explanationContext', value)
    },
    setCommonMistake: (value) => {
      setCommonMistake(value)
      createChunkForm.setValue('commonMistake', value)
    },
    setContextExamples: (value) => {
      setContextExamples(value ?? [])
      createChunkForm.setValue('contextExamples', value)
    },

    setGrammarPattern: (value) => {
      setGrammarPattern(value)
      createChunkForm.setValue('grammarPattern', value)
    },

    setMeaning: (value) => {
      setMeaning(value)
      createChunkForm.setValue('meaning', value)
    },

    setSelectedType: (value) => {
      setSelectedType(value as AutocompleteChunksForm['type'])
      createChunkForm.setValue(
        'type',
        value as NonNullable<AutocompleteChunksForm['type']>
      )
    },
  })

  const resetCreateChunkForm = createChunkForm.reset
  const resetAutocompleteForm = formAutocomplete.reset
  const resetState = useRef({
    contextKey: `${languageId}:${userContextSlug}`,
    version: resetVersion,
  })

  useEffect(() => {
    const contextKey = `${languageId}:${userContextSlug}`
    if (
      resetState.current.contextKey === contextKey &&
      resetState.current.version === resetVersion
    ) {
      return
    }

    resetState.current = { contextKey, version: resetVersion }
    setSelectedType('COLLOCATION')
    setExpression('')
    setCefrLevelValue('A2')
    setMeaning('')
    setCognitiveTip('')
    setAssociativePhoneticMethod('')
    setGrammarPattern('')
    setCommonMistake('')
    setIsSeparable(false)
    setUsageContext('')
    setVisuospatialAnchor('')
    setMicroCollocations([])
    setContextExamples([])

    resetCreateChunkForm({
      associativePhoneticMethod: '',
      cefrLevel: 'A2',
      commonMistake: '',
      contextExamples: [],
      explanationContext: '',
      expression: '',
      grammarPattern: '',
      languageId,
      meaning: '',
      slug: '',
      type: 'COLLOCATION',
    })
    resetAutocompleteForm({
      cefrLevelValue: 'A2',
      expression: '',
      type: 'COLLOCATION',
    })
  }, [
    languageId,
    resetAutocompleteForm,
    resetCreateChunkForm,
    resetVersion,
    userContextSlug,
  ])

  const handleAiAutocomplete = formAutocomplete.handleSubmit(
    onGenerateAutocomplete
  )

  const handleExpressionChange = (value: string) => {
    setExpression(value)
    formAutocomplete.setValue('expression', value, { shouldValidate: true })
    createChunkForm.setValue('expression', value)
    createChunkForm.setValue(
      'slug',
      value
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/gu, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/gu, '-')
        .replace(/^-|-$/gu, '')
    )
  }

  const handleTypeChange = (value: AutocompleteChunksForm['type']) => {
    setSelectedType(value)
    formAutocomplete.setValue('type', value)
    createChunkForm.setValue('type', value)
  }

  const handleCefrLevelChange = (
    value: NonNullable<AutocompleteChunksForm['cefrLevelValue']>
  ) => {
    setCefrLevelValue(value)
    formAutocomplete.setValue('cefrLevelValue', value)
    createChunkForm.setValue('cefrLevel', value)
  }

  const handleMeaningChange = (value: string) => {
    setMeaning(value)
    createChunkForm.setValue('meaning', value, { shouldValidate: true })
  }

  const handleCognitiveTipChange = (value: string) => {
    setCognitiveTip(value)
    createChunkForm.setValue('explanationContext', value, {
      shouldValidate: true,
    })
  }

  const handleAssociativePhoneticMethodChange = (value: string) => {
    setAssociativePhoneticMethod(value)
    createChunkForm.setValue('associativePhoneticMethod', value, {
      shouldValidate: true,
    })
  }

  const handleGrammarPatternChange = (value: string) => {
    setGrammarPattern(value)
    createChunkForm.setValue('grammarPattern', value, {
      shouldValidate: true,
    })
  }

  const handleCommonMistakeChange = (value: string) => {
    setCommonMistake(value)
    createChunkForm.setValue('commonMistake', value, {
      shouldValidate: true,
    })
  }

  const handleContextExamplesChange = (value: string[]) => {
    // estado mantém as linhas cruas (permite Enter no textarea);
    // o form só recebe as linhas preenchidas
    setContextExamples(value)
    createChunkForm.setValue(
      'contextExamples',
      value.filter((line) => line.trim() !== ''),
      {
        shouldValidate: true,
      }
    )
  }

  const handleInvalidSubmit = (
    errors: typeof createChunkForm.formState.errors
  ) => {
    const firstError = Object.values(errors).find((error) => error?.message)

    toast.add({
      description:
        firstError?.message ??
        'Confira os campos obrigatórios e tente novamente.',
      title: 'Não foi possível salvar o chunk',
      type: 'error',
    })
  }

  return {
    associativePhoneticMethod,
    cefrLevelValue,
    cognitiveTip,
    commonMistake,
    contextExamples,
    createChunkForm,
    expression,
    formAutocomplete,
    grammarPattern,
    handleAiAutocomplete,
    handleAssociativePhoneticMethodChange,
    handleCefrLevelChange,
    handleCognitiveTipChange,
    handleCommonMistakeChange,
    handleContextExamplesChange,
    handleExpressionChange,
    handleGrammarPatternChange,
    handleInvalidSubmit,
    handleTypeChange,
    handleMeaningChange,

    isGenerating,
    isOpen,
    isSeparable,
    meaning,
    microCollocations,
    onGenerateAutocomplete,
    onSubmit,
    selectedType,
    setIsOpen,
    usageContext,
    visuospatialAnchor,
  }
}
