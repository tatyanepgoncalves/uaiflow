'use client'

import type { ReactNode } from 'react'
import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useAuth } from '@/context/auth-context'

const SELECTED_CONTEXT_STORAGE_KEY = 'uaiflow-selected-context'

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
  const { loading: isAuthLoading, user } = useAuth()
  const [open, setOpen] = useState(false)
  const [selectedContextId, setSelectedContextId] = useState<string | null>(
    null
  )
  const [selectionUserId, setSelectionUserId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (isAuthLoading) {
      return
    }

    if (!user?.id) {
      setSelectedContextId(null)
      setSelectionUserId(null)
      return
    }

    const storageKey = `${SELECTED_CONTEXT_STORAGE_KEY}:${user.id}`
    setSelectedContextId(window.localStorage.getItem(storageKey))
    setSelectionUserId(user.id)
  }, [isAuthLoading, user?.id])

  useEffect(() => {
    if (isAuthLoading || !user?.id || selectionUserId !== user.id) {
      return
    }

    const storageKey = `${SELECTED_CONTEXT_STORAGE_KEY}:${user.id}`
    if (selectedContextId) {
      window.localStorage.setItem(storageKey, selectedContextId)
    } else {
      window.localStorage.removeItem(storageKey)
    }
  }, [isAuthLoading, selectedContextId, selectionUserId, user?.id])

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
