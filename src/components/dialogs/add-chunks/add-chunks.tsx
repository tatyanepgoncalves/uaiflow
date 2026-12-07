'use client'

import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import BannerAutocomplete from './banner-autocomplete'
import ButtonsFooter from './buttons-footer'
import ChunkExpressionLevel from './chunk-expression-level'
import DialogHeaderChunk from './dialog-header-chunk'
import AddChunksInputs from './inputs/add-chunks-inputs'
import SelectTypeChunk from './select-type-chunk'
import StatusAlgoritmo from './status-algoritmo'
import useAddChunk from './use-add-chunk'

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

  return (
    <Dialog onOpenChange={chunk.setIsOpen} open={chunk.isOpen}>
      <DialogTrigger
        render={
          <Button className={cn('py-5', classname)} variant="chunkSecondary" />
        }
      >
        <Plus className="h-4 w-4 shrink-0 text-[#551ee7] dark:text-[#B892FF]" />
        <p>Add Chunks</p>
      </DialogTrigger>

      <DialogContent className="no-scrollbar z-50 max-h-[85vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:max-w-2xl dark:border-[#ab55f7]/20 dark:bg-[#15102a] dark:text-white">
        <DialogHeaderChunk />

        <form
          className="w-full space-y-4 pt-2"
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
            contextPhrase={chunk.contextPhrase}
            errorAssociativePhoneticMethod={
              chunk.createChunkForm.formState.errors.associativePhoneticMethod
                ?.message
            }
            errorCognitiveTip={
              chunk.createChunkForm.formState.errors.explanationContext?.message
            }
            errorCommonMistake={
              chunk.createChunkForm.formState.errors.commonMistake?.message
            }
            errorContextExamples={
              chunk.createChunkForm.formState.errors.contextExamples?.message
            }
            errorContextPhrase={
              chunk.createChunkForm.formState.errors.exampleSentence?.message
            }
            errorGrammarPattern={
              chunk.createChunkForm.formState.errors.grammarPattern?.message
            }
            errorMeaning={
              chunk.createChunkForm.formState.errors.meaning?.message
            }
            grammarPattern={chunk.grammarPattern}
            isSeparable={chunk.isSeparable}
            meaning={chunk.meaning}
            microCollocations={chunk.microCollocations}
            setAssociativePhoneticMethod={
              chunk.handleAssociativePhoneticMethodChange
            }
            setCognitiveTip={chunk.handleCognitiveTipChange}
            setCommonMistake={chunk.handleCommonMistakeChange}
            setContextExamples={chunk.handleContextExamplesChange}
            setContextPhrase={chunk.handleContextPhraseChange}
            setGrammarPattern={chunk.handleGrammarPatternChange}
            setIsSeparable={chunk.handleIsSeparableChange}
            setMeaning={chunk.handleMeaningChange}
            setMicroCollocations={chunk.handleMicroCollocationsChange}
            setUsageContext={chunk.handleUsageContextChange}
            setVisuospatialAnchor={chunk.handleVisuospatialAnchorChange}
            usageContext={chunk.usageContext}
            visuospatialAnchor={chunk.visuospatialAnchor}
          />

          <StatusAlgoritmo />

          <ButtonsFooter setIsOpen={chunk.setIsOpen} />
        </form>
      </DialogContent>
    </Dialog>
  )
}
