'use client'

import { useParams } from 'next/navigation'
import { useCallback } from 'react'
import NotUserContextSelected from '@/components/private/metas-desafios/estado/not-user-context-selected'
import ListaFilter from '@/components/private/metas-desafios/lista-filter'
import MetaForm from '@/components/private/metas-desafios/meta-form'
import MetaHeader from '@/components/private/metas-desafios/meta-header'
import useObjectives from '@/components/private/metas-desafios/use-objectives'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'

export default function MetasDesafios() {
  const { slug } = useParams<{ slug: string }>()
  // Busca o contexto pelo params via slug
  const { userContext } = useUserContextDetails(slug)

  const userContextSlug = userContext?.slug ?? ''

  const objectives = useObjectives({ userContextSlug })

  const handleStartEdit = useCallback(
    (obj: unknown) =>
      objectives.handleStartEdit(
        obj as unknown as Parameters<typeof objectives.handleStartEdit>[0]
      ),
    [objectives.handleStartEdit]
  )

  if (!userContextSlug) {
    return <NotUserContextSelected />
  }

  return (
    <main className="mb-10 flex w-full items-center justify-center p-4 sm:px-6 md:px-8">
      <div className="flex w-full max-w-7xl flex-col items-center justify-center gap-4 md:gap-6 2xl:max-w-full">
        {/* Cabeçalho */}
        <MetaHeader selectedContext={userContext ?? null} />

        {/* Formulário de metas e desafios */}
        <MetaForm
          description={objectives.description}
          handleSubmit={objectives.handleSubmit}
          isCreating={objectives.isCreating}
          setDescription={objectives.setDescription}
          setTitle={objectives.setTitle}
          setType={objectives.setType}
          title={objectives.title}
          type={objectives.type}
        />

        {/* Lista de metas e desafios */}
        <ListaFilter
          editingDescription={objectives.editingDescription}
          editingId={objectives.editingId ?? ''}
          filterType={objectives.filterType}
          handleDelete={objectives.handleDelete}
          handleSaveEdit={objectives.handleSaveEdit}
          handleStartEdit={handleStartEdit}
          handleToggleStatus={objectives.handleToggleStatus}
          isDeleting={objectives.isDeleting}
          isErrorObjectives={objectives.isErrorObjectives}
          isLoadingObjectives={objectives.isLoadingObjectives}
          isUpdating={objectives.isUpdating}
          objectives={objectives.objectives}
          setEditingDescription={objectives.setEditingDescription}
          setEditingId={objectives.setEditingId}
          setFilterType={objectives.setFilterType}
        />
      </div>
    </main>
  )
}
