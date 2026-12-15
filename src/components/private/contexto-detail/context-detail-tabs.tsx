import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type useObjectives from '../../../hooks/objectives/use-objectives'
import Chunks from '../acervo/chunks/list-chunks/chunks'
import ObjectivesTab from './objectives-tab'

interface ContextDetailTabsProps {
  chunksCount: number
  flow: ReturnType<typeof useObjectives>
  languageId: string
  objectivesCount: number
  userContextSlug: string
}

const countClass =
  'rounded-full bg-purple-500/12 px-2 py-0.5 text-xs font-bold text-purple-800 tabular-nums dark:bg-violet-500/20 dark:text-violet-200'

export default function ContextDetailTabs({
  chunksCount,
  objectivesCount,
  languageId,
  userContextSlug,
  flow,
}: ContextDetailTabsProps) {
  return (
    <Tabs className="w-full space-y-5" defaultValue="chunks">
      <TabsList className="border-border/80 bg-muted/70 w-full max-w-lg scrollbar-none justify-start gap-1.5 overflow-x-auto overflow-y-hidden rounded-2xl border p-1 dark:border-zinc-800/80 dark:bg-zinc-900/70 [&::-webkit-scrollbar]:hidden">
        <TabsTrigger
          className="gap-2 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
          value="chunks"
        >
          <span>Chunks</span>
          <span className={countClass}>
            {chunksCount.toLocaleString('pt-BR')}
          </span>
        </TabsTrigger>
        <TabsTrigger
          className="gap-2 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
          value="objectives"
        >
          <span>Objetivos e dificuldades</span>
          <span className={countClass}>
            {objectivesCount.toLocaleString('pt-BR')}
          </span>
        </TabsTrigger>
      </TabsList>

      <TabsContent className="outline-none" value="chunks">
        <Chunks languageId={languageId} userContextSlug={userContextSlug} />
      </TabsContent>
      <TabsContent className="outline-none" value="objectives">
        <ObjectivesTab flow={flow} />
      </TabsContent>
    </Tabs>
  )
}
