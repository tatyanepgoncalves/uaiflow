'use client'

import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import BannerAutocomplete from './banner-autocomplete'
import ButtonsFooter from './buttons-footer'
import ChunkExpressionLevel from './chunk-expression-level'
import DialogHeaderChunk from './dialog-header-chunk'
import AddChunksInputs from './inputs/add-chunks-inputs'
import SelectTypeChunk from './select-type-chunk'
import StatusAlgoritmo from './status-algoritmo'
import useAddChunk from './use-add-chunk'

interface AddChunksProps {
  languageId: string
  userContextId: string
}

export default function AddChunks({
  languageId,
  userContextId,
}: AddChunksProps) {
  const {
    associativePhoneticMethod,
    cefrLevelValue,
    cognitiveTip,
    commonMistake,
    contextPhrase,
    createChunkForm,
    expression,
    grammarPattern,
    handleAiAutocomplete,
    handleAssociativePhoneticMethodChange,
    handleCefrLevelChange,
    handleCognitiveTipChange,
    handleCommonMistakeChange,
    handleContextExamplesChange,
    handleContextPhraseChange,
    handleExpressionChange,
    handleGrammarPatternChange,
    handleInvalidSubmit,
    handleIsSeparableChange,
    handleMicroCollocationsChange,
    handleMeaningChange,
    handleTypeChange,
    handleUsageContextChange,
    handleVisuospatialAnchorChange,
    isGenerating,
    isSeparable,
    isOpen,
    meaning,
    microCollocations,
    onSubmit,
    selectedType,
    contextExamples,
    setIsOpen,
    usageContext,
    visuospatialAnchor,
  } = useAddChunk({
    languageId,

    userContextId,
  })

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger
        render={<Button className="py-5" variant="chunkSecondary" />}
      >
        <Plus className="h-4 w-4 shrink-0 text-[#551ee7] dark:text-[#B892FF]" />
        <p>Add Chunks</p>
      </DialogTrigger>

      <DialogContent className="no-scrollbar z-50 max-h-[85vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:max-w-2xl dark:border-[#ab55f7]/20 dark:bg-[#15102a] dark:text-white">
        <DialogHeaderChunk />

        <form
          className="w-full space-y-4 pt-2"
          id="add-chunk-form"
          onSubmit={createChunkForm.handleSubmit(onSubmit, handleInvalidSubmit)}
        >
          <SelectTypeChunk
            error={createChunkForm.formState.errors.type?.message}
            selectedType={selectedType}
            setSelectedType={handleTypeChange}
          />

          <ChunkExpressionLevel
            cefrLevelValue={cefrLevelValue}
            errorCefrLevel={createChunkForm.formState.errors.cefrLevel?.message}
            errorExpression={
              createChunkForm.formState.errors.expression?.message
            }
            expression={expression}
            setCefrLevelValue={handleCefrLevelChange}
            setExpression={handleExpressionChange}
          />

          <BannerAutocomplete
            handleAiAutocomplete={handleAiAutocomplete}
            isGenerating={isGenerating}
          />

          <AddChunksInputs
            associativePhoneticMethod={associativePhoneticMethod}
            cognitiveTip={cognitiveTip}
            commonMistake={commonMistake}
            contextExamples={contextExamples}
            contextPhrase={contextPhrase}
            errorAssociativePhoneticMethod={
              createChunkForm.formState.errors.associativePhoneticMethod
                ?.message
            }
            errorCognitiveTip={
              createChunkForm.formState.errors.explanationContext?.message
            }
            errorCommonMistake={
              createChunkForm.formState.errors.commonMistake?.message
            }
            errorContextExamples={
              createChunkForm.formState.errors.contextExamples?.message
            }
            errorContextPhrase={
              createChunkForm.formState.errors.exampleSentence?.message
            }
            errorGrammarPattern={
              createChunkForm.formState.errors.grammarPattern?.message
            }
            errorMeaning={createChunkForm.formState.errors.meaning?.message}
            grammarPattern={grammarPattern}
            hasMicroCollocationError={
              !!createChunkForm.formState.errors.microCollocations
            }
            isSeparable={isSeparable}
            meaning={meaning}
            microCollocations={microCollocations}
            setAssociativePhoneticMethod={handleAssociativePhoneticMethodChange}
            setCognitiveTip={handleCognitiveTipChange}
            setCommonMistake={handleCommonMistakeChange}
            setContextExamples={handleContextExamplesChange}
            setContextPhrase={handleContextPhraseChange}
            setGrammarPattern={handleGrammarPatternChange}
            setIsSeparable={handleIsSeparableChange}
            setMeaning={handleMeaningChange}
            setMicroCollocations={handleMicroCollocationsChange}
            setUsageContext={handleUsageContextChange}
            setVisuospatialAnchor={handleVisuospatialAnchorChange}
            usageContext={usageContext}
            visuospatialAnchor={visuospatialAnchor}
          />

          <StatusAlgoritmo />

          <ButtonsFooter setIsOpen={setIsOpen} />
        </form>
      </DialogContent>
    </Dialog>
  )
}
