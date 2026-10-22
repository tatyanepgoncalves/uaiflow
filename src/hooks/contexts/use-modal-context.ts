'use client'

import {
  createContext,
  createElement,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from 'react'

interface ModalContextValue {
  open: boolean
  searchTerm: string
  selectedContextId: string | null
  setOpen: (open: boolean) => void
  setSearchTerm: (searchTerm: string) => void
  setSelectedContextId: (selectedContextId: string | null) => void
}

const ModalContext = createContext<ModalContextValue | null>(null)

export function ModalContextProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [selectedContextId, setSelectedContextId] = useState<string | null>(
    null
  )
  const [searchTerm, setSearchTerm] = useState('')

  const value = useMemo(
    () => ({
      open,
      searchTerm,
      selectedContextId,
      setOpen,
      setSearchTerm,
      setSelectedContextId,
    }),
    [open, searchTerm, selectedContextId]
  )

  return createElement(ModalContext.Provider, { value }, children)
}

export default function useModalContext() {
  const context = useContext(ModalContext)

  if (!context) {
    throw new Error(
      'useModalContext deve ser utilizado dentro de um ModalContextProvider.'
    )
  }

  return context
}
