import React, { useState } from 'react'

export default function useModalContext() {
  const [open, setOpen] = useState(false)
  const [selectedContextId, setSelectedContextId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')


  return {
      open,
    setOpen,
    selectedContextId,
    setSelectedContextId,
    searchTerm,
    setSearchTerm,
  }
}
