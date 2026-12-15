'use client'

import type { ReactNode } from 'react'
import { createContext, useContext } from 'react'
import type { UserContextFlow } from '../hooks/contexts/criar-contexto/use-user-context'
import useUserContext from '../hooks/contexts/criar-contexto/use-user-context'

const UserContextFlowContext = createContext<UserContextFlow | null>(null)

export function UserContextFlowProvider({ children }: { children: ReactNode }) {
  const flow = useUserContext()

  return (
    <UserContextFlowContext.Provider value={flow}>
      {children}
    </UserContextFlowContext.Provider>
  )
}

export function useUserContextFlow() {
  const flow = useContext(UserContextFlowContext)

  if (!flow) {
    throw new Error(
      'useUserContextFlow must be used within UserContextFlowProvider'
    )
  }

  return flow
}
