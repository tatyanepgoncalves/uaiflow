'use client'

import useDashboard from '@/components/private/dashboard/hooks/use-dashboard' // Aproveitando o contexto ativo do seu dashboard
import ListaFilter from './lista-filter'
import MetaForm from './meta-form'
import MetaHeader from './meta-header'
import useObjectives from './use-objectives'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface MetasDesafiosContentProps {
  userId: string
}

export default function MetasDesafiosContent({
  userId,
}: MetasDesafiosContentProps) {
  // Obtém o contexto ativo utilizando seu hook de dashboard existente
  const { selectedContext } = useDashboard(userId) // Ou obtenha via props/rota
  const userContextId = selectedContext?.id ?? ''

  const objetives = useObjectives({ userContextId })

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
          description={objetives.description}
          handleSubmit={objetives.handleSubmit}
          isCreating={objetives.isCreating}
          setDescription={objetives.setDescription}
          setType={objetives.setType}
          type={objetives.type}
          title={objetives.title}
          setTitle={objetives.setTitle}
        />

        <ListaFilter
          editingDescription={objetives.editingDescription}
          editingId={objetives.editingId ?? ''}
          filterType={objetives.filterType}
          handleDelete={objetives.handleDelete}
          handleSaveEdit={objetives.handleSaveEdit}
          handleStartEdit={objetives.handleStartEdit}
          handleToggleStatus={objetives.handleToggleStatus}
          isDeleting={objetives.isDeleting}
          isErrorObjectives={objetives.isErrorObjectives}
          isLoadingObjectives={objetives.isLoadingObjectives}
          isUpdating={objetives.isUpdating}
          objectives={objetives.objectives}
          setEditingDescription={objetives.setEditingDescription}
          setEditingId={objetives.setEditingId}
          setFilterType={objetives.setFilterType}
        />

        <div className='w-full flex items-center justify-between'>
          <Button variant="default" className='h-11 font-semibold' render={<Link  href='/dashboard'/>}
          >

            Ir para o Central de Aprendizado
          </Button>

          <Button className='h-11 font-semibold border ' variant="outline" render={<Link  href='/dashboard'/>}>

             Ir para o Dashboard
          </Button>
        </div>

      </div>
    </main>
  )
}
