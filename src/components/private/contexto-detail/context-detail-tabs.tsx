import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import Chunks from '../acervo/chunks/list-chunks/chunks'
import type { ObjectiveView } from './objective-item'
import ObjectivesTab from './objectives-tab'

interface ContextDetailTabsProps {
  chunksCount: number
  isError: boolean
  isLoading: boolean
  languageId: string
  objectives: (ObjectiveView & { type: string })[]
  objectivesCount: number
  onRetry: () => void
  userContextSlug: string
}

const countClass =
  'bg-surface-container-high text-description-primary rounded-full px-2 py-0.5 text-xs tabular-nums group-data-active:bg-primary-200 group-data-active:text-primary-900 dark:group-data-active:bg-primary-500/30 dark:group-data-active:text-primary-100'

export default function ContextDetailTabs({
  chunksCount,
  objectivesCount,
  languageId,
  userContextSlug,
  isError,
  isLoading,
  objectives,
  onRetry,
}: ContextDetailTabsProps) {
  return (
    <Tabs defaultValue="chunks">
      <TabsList className="bg-card border-outline-variant/50 w-full max-w-md scrollbar-none justify-start gap-2 overflow-x-auto rounded-xl border-0 px-1 shadow-sm [&::-webkit-scrollbar]:hidden">
        <TabsTrigger value="chunks">
          Chunks
          <span className={countClass}>
            {chunksCount.toLocaleString('pt-BR')}
          </span>
        </TabsTrigger>
        <TabsTrigger value="objectives">
          Objetivos e dificuldades
          <span className={countClass}>
            {objectivesCount.toLocaleString('pt-BR')}
          </span>
        </TabsTrigger>
      </TabsList>

      <TabsContent className="mt-6" value="chunks">
        <Chunks languageId={languageId} userContextSlug={userContextSlug} />
      </TabsContent>
      <TabsContent className="mt-6" value="objectives">
        <ObjectivesTab
          isError={isError}
          isLoading={isLoading}
          objectives={objectives}
          onRetry={onRetry}
          userContextSlug={userContextSlug}
        />
      </TabsContent>
    </Tabs>
  )
}
