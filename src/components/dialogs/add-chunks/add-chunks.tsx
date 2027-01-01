'use client'

import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import useAddChunk from '@/hooks/dialogs/use-add-chunk'
import { cn } from '@/lib/utils'
import BannerAutocomplete from './banner-autocomplete'
import ButtonsFooter from './buttons-footer'
import ChunkExpressionLevel from './chunk-expression-level'
import DialogHeaderChunk from './dialog-header-chunk'
import AddChunksInputs from './inputs/add-chunks-inputs'
import SelectTypeChunk from './select-type-chunk'
import StatusAlgoritmo from './status-algoritmo'

interface AddChunksProps {
  classname?: string
  languageId: string
  userContextSlug: string
}

export default function AddChunks({
  languageId,
  userContextSlug,
  classname,
}: AddChunksProps) {
  const chunk = useAddChunk({
    languageId,
    userContextSlug,
  })

  console.log(
    'Formulário de adição de blocos:',
    chunk.createChunkForm.getValues()
  )

  return (
    <Tooltip>
      <Dialog onOpenChange={chunk.setIsOpen} open={chunk.isOpen}>
        <TooltipTrigger
          render={
            <DialogTrigger
              render={
                <Button
                  className={cn(
                    'h-11 gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 font-semibold text-purple-800 hover:border-purple-500/50 hover:bg-purple-500/15 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200 dark:hover:bg-violet-500/25',
                    classname
                  )}
                  nativeButton={true}
                  variant="outline"
                />
              }
            />
          }
        >
          <Plus aria-hidden="true" className="size-4 shrink-0" />
          <span>Add blocos</span>
        </TooltipTrigger>
        <TooltipContent className="text-center">
          <p>
            Dialog para que possa add uma expression e IA preenche os restante
            dos campos.
          </p>
        </TooltipContent>

        <DialogContent className="border-border/90 bg-card text-card-foreground no-scrollbar z-50 max-h-[88dvh] overflow-y-auto rounded-3xl border p-5 shadow-2xl sm:w-[calc(100%-2rem)] sm:max-w-2xl sm:p-6 dark:border-zinc-800/90">
          <DialogHeaderChunk />

          <form
            className="w-full space-y-4 pt-3"
            id="add-chunk-form"
            onSubmit={chunk.createChunkForm.handleSubmit(
              chunk.onSubmit,
              chunk.handleInvalidSubmit
            )}
          >
            <SelectTypeChunk
              error={chunk.createChunkForm.formState.errors.type?.message}
              selectedType={chunk.selectedType}
              setSelectedType={chunk.handleTypeChange}
            />

            <ChunkExpressionLevel
              cefrLevelValue={chunk.cefrLevelValue}
              errorCefrLevel={
                chunk.createChunkForm.formState.errors.cefrLevel?.message
              }
              errorExpression={
                chunk.createChunkForm.formState.errors.expression?.message
              }
              expression={chunk.expression}
              setCefrLevelValue={chunk.handleCefrLevelChange}
              setExpression={chunk.handleExpressionChange}
            />

            <BannerAutocomplete
              handleAiAutocomplete={chunk.handleAiAutocomplete}
              isGenerating={chunk.isGenerating}
            />

            <AddChunksInputs
              associativePhoneticMethod={chunk.associativePhoneticMethod}
              cognitiveTip={chunk.cognitiveTip}
              commonMistake={chunk.commonMistake}
              contextExamples={chunk.contextExamples}
              errorAssociativePhoneticMethod={
                chunk.createChunkForm.formState.errors.associativePhoneticMethod
                  ?.message
              }
              errorCognitiveTip={
                chunk.createChunkForm.formState.errors.explanationContext
                  ?.message
              }
              errorCommonMistake={
                chunk.createChunkForm.formState.errors.commonMistake?.message
              }
              errorContextExamples={
                chunk.createChunkForm.formState.errors.contextExamples?.message
              }
              errorGrammarPattern={
                chunk.createChunkForm.formState.errors.grammarPattern?.message
              }
              errorMeaning={
                chunk.createChunkForm.formState.errors.meaning?.message
              }
              grammarPattern={chunk.grammarPattern}
              meaning={chunk.meaning}
              setAssociativePhoneticMethod={
                chunk.handleAssociativePhoneticMethodChange
              }
              setCognitiveTip={chunk.handleCognitiveTipChange}
              setCommonMistake={chunk.handleCommonMistakeChange}
              setContextExamples={chunk.handleContextExamplesChange}
              setGrammarPattern={chunk.handleGrammarPatternChange}
              setMeaning={chunk.handleMeaningChange}
            />

            <StatusAlgoritmo />

            <ButtonsFooter
              isSubmitting={chunk.createChunkForm.formState.isSubmitting}
              setIsOpen={chunk.setIsOpen}
            />
          </form>
        </DialogContent>
      </Dialog>
    </Tooltip>
  )
}
