import { useState } from 'react'

export default function useModalContext() {
  const [open, setOpen] = useState(false)
  const [selectedContextId, setSelectedContextId] = useState<string | null>(
    null
  )
  const [searchTerm, setSearchTerm] = useState('')

  return {
    open,
    searchTerm,
    selectedContextId,
    setOpen,
    setSearchTerm,
    setSelectedContextId,
  }
}
