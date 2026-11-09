// app/objetivos/page.tsx
'use client'

import { useState } from 'react'
import useDashboard from '@/components/private/dashboard/hooks/use-dashboard' // Aproveitando o contexto ativo do seu dashboard
import { useUserObjectives } from '@/components/private/metas-desafios/use-user-objectives'
import ListaFilter from './lista-filter'
import MetaForm from './meta-form'
import MetaHeader from './meta-header'

interface MetasDesafiosContentProps {
  userId: string
}

export default function MetasDesafiosContent({
  userId,
}: MetasDesafiosContentProps) {
  // Obtém o contexto ativo utilizando seu hook de dashboard existente
  const { selectedContext } = useDashboard(userId) // Ou obtenha via props/rota
  const userContextId = selectedContext?.id ?? ''

  const [filterType, setFilterType] = useState<
    'GOAL' | 'DIFFICULTY' | undefined
  >(undefined)
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'GOAL' | 'DIFFICULTY'>('GOAL')

  const {
    objectives,
    isLoadingObjectives,
    isErrorObjectives,
    createObjective,
    isCreating,
  } = useUserObjectives({ typeFilter: filterType, userContextId })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!(description.trim() && userContextId)) {
      return
    }

    await createObjective({
      description,
      status: 'ACTIVE',
      type,
    })

    setDescription('')
  }

  if (!userContextId) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">
        Selecione um contexto de aprendizado ativo para gerenciar seus
        objetivos.
      </div>
    )
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-8 rounded-md border border-input bg-zinc-50 p-4 shadow-md dark:bg-background">
        {/* Cabeçalho */}
        <MetaHeader selectedContext={selectedContext ?? null} />

        <MetaForm
          description={description}
          handleSubmit={handleSubmit}
          isCreating={isCreating}
          setDescription={setDescription}
          setType={setType}
          type={type}
        />

        <ListaFilter
          filterType={filterType}
          isErrorObjectives={isErrorObjectives}
          isLoadingObjectives={isLoadingObjectives}
          objectives={objectives}
          setFilterType={setFilterType}
        />
      </div>
    </main>
  )
}
