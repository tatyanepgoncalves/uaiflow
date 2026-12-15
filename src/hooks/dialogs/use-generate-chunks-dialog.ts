import type { ChangeEvent, FormEvent, MouseEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import useButtonGenerateChunks from '../chunks/use-button-generate-chunks'

interface UseGenerateChunksDialogProps {
  userContextSlug: string
}

interface Observation {
  id: number
  value: string
}

export default function useGenerateChunksDialog({
  userContextSlug,
}: UseGenerateChunksDialogProps) {
  const [open, setOpen] = useState(false)
  const [observations, setObservations] = useState<Observation[]>([
    { id: 0, value: '' },
  ])

  const nextObservationId = useRef(1)
  const observationsForRequest = observations
    .map(({ value }) => value.trim())
    .filter((value) => value.length > 0)

  const data =
    observationsForRequest.length > 0
      ? { observation: observationsForRequest }
      : {}
  const { handleClickGenerate, mutation } = useButtonGenerateChunks({
    data,
    userContextSlug,
  })

  useEffect(() => {
    if (!mutation.isSuccess) {
      return
    }

    setOpen(false)
    setObservations([{ id: 0, value: '' }])
    nextObservationId.current = 1
  }, [mutation.isSuccess])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleClickGenerate()
  }

  const handleObservationChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const observationId = Number(event.currentTarget.dataset.observationId)
    const { value } = event.currentTarget

    setObservations((current) =>
      current.map((observation) =>
        observation.id === observationId
          ? { ...observation, value }
          : observation
      )
    )
  }

  const addObservation = () => {
    if (observations.length >= 10) {
      return
    }

    const id = nextObservationId.current
    nextObservationId.current += 1
    setObservations((current) =>
      current.length < 10 ? [...current, { id, value: '' }] : current
    )
  }

  const removeObservation = (event: MouseEvent<HTMLButtonElement>) => {
    const observationId = Number(event.currentTarget.dataset.observationId)

    setObservations((current) =>
      current.length > 1
        ? current.filter((observation) => observation.id !== observationId)
        : current
    )
  }

  return {
    addObservation,
    handleObservationChange,
    handleClickGenerate,
    handleSubmit,
    mutation,
    open,
    setOpen,
    observations,
    setObservations,
    nextObservationId,
    observationsForRequest,
    data,
    removeObservation,
  }
}
