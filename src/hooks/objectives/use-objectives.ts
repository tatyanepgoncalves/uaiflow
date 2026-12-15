import { useState } from 'react'
import { useUserObjectives } from './use-user-objectives'

interface UseObjectivesProps {
  userContextSlug: string
}

export default function useObjectives({ userContextSlug }: UseObjectivesProps) {
  const [filterType, setFilterType] = useState<
    'GOAL' | 'DIFFICULTY' | undefined
  >(undefined)
  const [description, setDescription] = useState('')
  const [title, setTitle] = useState('')
  const [type, setType] = useState<'GOAL' | 'DIFFICULTY'>('GOAL')

  // Estado para controlar a edição inline
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingDescription, setEditingDescription] = useState('')
  const [editingTitle, setEditingTitle] = useState('')

  const {
    objectives,
    isLoadingObjectives,
    isErrorObjectives,
    createObjective,
    deleteObjective,
    isCreating,
    isDeleting,
    isUpdating,
    updateObjective,
    refetchObjectives,
  } = useUserObjectives({ userContextSlug })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!(description.trim() && title.trim() && userContextSlug)) {
      return
    }

    try {
      await createObjective({
        description,
        title,
        type,
      })
    } catch {
      return false
    }

    setDescription('')
    setTitle('')

    return true
  }

  const handleStartEdit = (obj: {
    id: string
    description: string
    title: string
  }) => {
    setEditingId(obj.id)
    setEditingDescription(obj.description)
    setEditingTitle(obj.title)
  }

  const handleSaveEdit = async (id: string) => {
    const trimmedTitle = editingTitle.trim()
    const trimmedDescription = editingDescription.trim()

    if (!(trimmedTitle && trimmedDescription)) {
      return
    }

    await updateObjective({
      data: { description: editingDescription, title: editingTitle },
      id,
    })
    setEditingId(null)
    setDescription('')
    setTitle('')
  }

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'RESOLVED' ? 'ACTIVE' : 'RESOLVED'
    await updateObjective({ data: { status: nextStatus }, id })
  }

  const handleDelete = async (id: string) => {
    await deleteObjective(id)
  }

  return {
    refetchObjectives,
    description,
    editingDescription,
    editingId,
    editingTitle,
    filterType,
    handleDelete,
    handleSaveEdit,
    handleStartEdit,
    handleSubmit,
    handleToggleStatus,
    isCreating,
    isDeleting,
    isErrorObjectives,
    isLoadingObjectives,
    isUpdating,

    objectives,
    setDescription,
    setEditingDescription,
    setEditingId,
    setEditingTitle,
    setFilterType,
    setTitle,
    setType,
    title,
    type,
  }
}
