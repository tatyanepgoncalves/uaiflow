import type { ChangeEvent, MouseEvent } from 'react'
import { useCallback, useState } from 'react'
import { PRESET_CONTEXT_DEFINITIONS } from './data'

export default function useDefinicao() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleTitleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value),
    []
  )

  const handleDescriptionChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) =>
      setDescription(event.target.value),
    []
  )

  const applyContextPreset = useCallback(
    (preset: { description: string; title: string }) => {
      setTitle(preset.title)
      setDescription(preset.description)
    },
    []
  )

  const handlePresetClick = (event: MouseEvent<HTMLButtonElement>) => {
    const preset = PRESET_CONTEXT_DEFINITIONS.find(
      ({ id }) => id === event.currentTarget.dataset.presetId
    )

    if (preset) {
      applyContextPreset(preset)
    }
  }

  return {
    title,
    setTitle,
    description,
    setDescription,
    handleTitleChange,
    handleDescriptionChange,
    applyContextPreset,
    handlePresetClick,
  }
}
