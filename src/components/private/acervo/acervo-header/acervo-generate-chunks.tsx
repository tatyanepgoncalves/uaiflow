// acervo-generate-chunks.tsx
import { Brain } from 'lucide-react'
import AddChunks from '@/components/dialogs/add-chunks/add-chunks'

interface AcervoGenerateChunksProps {
  languageId: string
  userContextSlug: string
}

export default function AcervoGenerateChunks({
  languageId,
  userContextSlug,
}: AcervoGenerateChunksProps) {
  return (
    <div className="bg-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-description-primary flex items-center gap-2 text-sm">
        <Brain
          aria-hidden="true"
          className="text-primary-700 dark:text-secondary-300 size-4 shrink-0"
        />
        Expanda seu repertório com curadoria inteligente ou anotações próprias.
      </p>
      <AddChunks languageId={languageId} userContextSlug={userContextSlug} />
    </div>
  )
}
