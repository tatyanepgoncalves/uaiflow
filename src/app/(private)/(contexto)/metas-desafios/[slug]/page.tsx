'use client'

import { useParams } from 'next/navigation'
import NotUserContextSelected from '@/components/private/metas-desafios/estado/not-user-context-selected'
import ListaFilter from '@/components/private/metas-desafios/lista-filter'
import MetaForm from '@/components/private/metas-desafios/meta-form'
import MetaHeader from '@/components/private/metas-desafios/meta-header'
import useObjectives from '@/components/private/metas-desafios/use-objectives'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'

export default function MetasDesafios() {
  const { slug } = useParams<{ slug: string }>()
  const { userContext } = useUserContextDetails(slug)

  const userContextSlug = userContext?.slug ?? ''
  const objectives = useObjectives({ userContextSlug })

  if (!userContextSlug) {
    return <NotUserContextSelected />
  }

  return (
    <main className="mx-auto w-full max-w-screen-2xl p-4 sm:px-6 lg:px-8 lg:py-6">
      {/*
        < xl : tudo empilhado (header → form → colunas)
        ≥ xl : form fixo à esquerda + colunas Metas/Dificuldades à direita,
               aproveitando a largura para não alongar a página.
      */}
      <div className="flex flex-col gap-6 xl:grid xl:grid-cols-[minmax(22rem,46rem)_minmax(0,1fr)] xl:items-start xl:gap-8">
        <aside className="flex flex-col gap-4 xl:sticky xl:top-6">
          <MetaHeader selectedContext={userContext ?? null} />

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
        </aside>

        <ListaFilter
          editingDescription={objectives.editingDescription}
          editingId={objectives.editingId}
          handleDelete={objectives.handleDelete}
          handleSaveEdit={objectives.handleSaveEdit}
          handleStartEdit={objectives.handleStartEdit}
          handleToggleStatus={objectives.handleToggleStatus}
          isDeleting={objectives.isDeleting}
          isErrorObjectives={objectives.isErrorObjectives}
          isLoadingObjectives={objectives.isLoadingObjectives}
          isUpdating={objectives.isUpdating}
          objectives={objectives.objectives}
          setEditingDescription={objectives.setEditingDescription}
          setEditingId={objectives.setEditingId}
        />
      </div>
    </main>
  )
}
