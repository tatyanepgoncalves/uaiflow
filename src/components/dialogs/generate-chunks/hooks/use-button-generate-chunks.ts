import { useCallback, useState } from 'react'
import type { CEFR_LEVELS, CHUNK_TYPES } from '@/lib/types'
import useGenerateChunks from './use-generate-chunks'

interface UseButtonGenerateChunksProps {
  userContextId: string
}

export default function useButtonGenerateChunks({
  userContextId,
}: UseButtonGenerateChunksProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { form, fields, append, remove, onSubmit, isGenerating } =
    useGenerateChunks({
      onSuccess: () => setIsOpen(false),
      userContextId,
    })

  const {
    register,
    watch,
    getValues,
    setValue,
    formState: { errors },
  } = form
  const selectedLevels = watch('cefrLevels') || []
  const selectedTypes = watch('type') || []

  const toggleCefrLevel = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const level = event.currentTarget.dataset
        .level as (typeof CEFR_LEVELS)[number]
      const currentLevels = getValues('cefrLevels') || []
      if (currentLevels.includes(level)) {
        if (currentLevels.length > 1) {
          setValue(
            'cefrLevels',
            currentLevels.filter((item) => item !== level)
          )
        }
      } else {
        setValue('cefrLevels', [...currentLevels, level])
      }
    },
    [getValues, setValue]
  )

  const toggleChunkType = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const type = event.currentTarget.dataset
        .type as (typeof CHUNK_TYPES)[number]['value']
      const currentTypes = getValues('type') || []
      if (currentTypes.includes(type)) {
        setValue(
          'type',
          currentTypes.filter((item) => item !== type)
        )
      } else {
        setValue('type', [...currentTypes, type])
      }
    },
    [getValues, setValue]
  )

  const handleAppendTopic = useCallback(() => {
    append({ context: '', topic: '' })
  }, [append])

  const handleRemoveTopic = useCallback(
    (index: number) => () => {
      remove(index)
    },
    [remove]
  )

  const handleCloseDialog = useCallback(() => {
    setIsOpen(false)
  }, [])

  return {
    errors,
    isOpen,
    fields,
    append,
    remove,
    onSubmit,
    isGenerating,
    register,
    getValues,
    setValue,
    selectedLevels,
    selectedTypes,
    toggleCefrLevel,
    toggleChunkType,
    handleAppendTopic,
    handleRemoveTopic,
    handleCloseDialog,
    setIsOpen,
  }
}
