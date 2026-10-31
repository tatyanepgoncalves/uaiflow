import { Brain } from 'lucide-react'
import AddChunks from '@/components/dialogs/add-chunks/add-chunks'

interface AcervoGenerateChunksProps {
  languageId: string
  userContextId: string
}

export default function AcervoGenerateChunks({
  languageId,
  userContextId,
}: AcervoGenerateChunksProps) {
  return (
    <section className="flex w-full items-center justify-between p-4 dark:border dark:border-[#6E44FF]/12">
      <div className="flex items-center gap-2">
        <Brain className="h-4 w-4 shrink-0 text-[#551ee7]" />
        <p className="text-muted-foreground text-xs">
          Expanda seu repertório ativo com curadoria inteligente ou anotações
          próprias.
        </p>
      </div>
      <div>
        <AddChunks languageId={languageId} userContextId={userContextId} />
      </div>
    </section>
  )
}
