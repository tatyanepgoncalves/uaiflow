'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import useAutocompleteChunk from '@/hooks/chunks/use-autocomplete-chunk'
import AddChunksInputs from './add-chunks-inputs'
import BannerAutocomplete from './banner-autocomplete'
import ButtonsFooter from './buttons-footer'
import ChunkExpressionLevel from './chunk-expression-level'
import DialogHeaderChunk from './dialog-header-chunk'
import SelectTypeChunk from './select-type-chunk'
import StatusAlgoritmo from './status-algoritmo'

interface AddChunksProps {
  languageId: string
}

export default function AddChunks({ languageId }: AddChunksProps) {
  const {
    form,
    onGenerate: onGenerateAutocomplete,
    isGenerating,
    isOpen,
    setIsOpen,
  } = useAutocompleteChunk(languageId)

  const [selectedType, setSelectedType] = useState('PHRASAL VERB')
  const [expression, setExpression] = useState('')
  const [cefrLevelValue, setCefrLevelValue] = useState('A2')
  const [meaning, setMeaning] = useState('')
  const [contextPhrase, setContextPhrase] = useState('')
  const [cognitiveTip, setCognitiveTip] = useState('')

  const handleAiAutocomplete = () => {
    onGenerateAutocomplete({
      cefrLevelTarget: cefrLevelValue as
        | 'A1'
        | 'A2'
        | 'B1'
        | 'B2'
        | 'C1'
        | 'C2',
      expression,
      type: selectedType as
        | 'COLLOCATION'
        | 'IDIOM'
        | 'PHRASAL VERB'
        | 'FIXED PHRASE'
        | 'CHUNK',
    })
  }

  return (
    <Dialog onOpenChange={setIsOpen} open={isOpen}>
      <DialogTrigger
        render={<Button className="py-5" variant="chunkSecondary" />}
      >
        <Plus className="h-4 w-4 shrink-0 text-[#551ee7] dark:text-[#B892FF]" />
        <p>Add Chunks</p>
      </DialogTrigger>

      <DialogContent className="no-scrollbar max-h-[85vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl sm:max-w-2xl dark:border-[#ab55f7]/20 dark:bg-[#15102a] dark:text-white">
        <DialogHeaderChunk />

        <form
          className="w-full space-y-4 pt-2"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Tipo de Estrutura */}
          <SelectTypeChunk
            selectedType={selectedType}
            setSelectedType={setSelectedType}
          />

          {/* Grid: Expressão & Nível CEFR */}
          <ChunkExpressionLevel
            cefrLevelValue={cefrLevelValue}
            expression={expression}
            setCefrLevelValue={setCefrLevelValue}
            setExpression={setExpression}
          />

          {/* Banner de Autocompletar com IA */}
          <BannerAutocomplete
            handleAiAutocomplete={handleAiAutocomplete}
            isGenerating={isGenerating}
          />

          {/* Significado + Frase de Contexto + Dica Cognitiva */}
          <AddChunksInputs
            cognitiveTip={cognitiveTip}
            contextPhrase={contextPhrase}
            meaning={meaning}
            setCognitiveTip={setCognitiveTip}
            setContextPhrase={setContextPhrase}
            setMeaning={setMeaning}
          />

          {/* Status Algoritmo SRS */}
          <StatusAlgoritmo />

          {/* Botões do Rodapé */}
          <ButtonsFooter setIsOpen={setIsOpen} />
        </form>
      </DialogContent>
    </Dialog>
  )
}
