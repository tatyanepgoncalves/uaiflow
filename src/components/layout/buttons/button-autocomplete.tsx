'use client'

import { Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import useAddChunk from '@/hooks/dialogs/use-add-chunk'

interface ButtonAutocompleteProps {
  languageId: string
  userContextSlug: string
}

export default function ButtonAutocomplete({
  languageId,
  userContextSlug,
}: ButtonAutocompleteProps) {
  const chunk = useAddChunk({ languageId, userContextSlug })

  return (
    <div className="group relative inline-block">
      <div className="absolute -inset-1 bg-linear-to-r from-purple-600/60 via-violet-600/60 to-indigo-600/60 opacity-70 shadow-xs shadow-purple-600/40 blur-md transition group-hover:opacity-100 hover:shadow-purple-600/60 dark:from-purple-600 dark:via-violet-600 dark:to-indigo-600" />
      <Button
        className="relative h-10 bg-linear-to-r from-purple-600 via-violet-600 to-indigo-600 font-medium"
        disabled={chunk.isGenerating}
        nativeButton={false}
        onClick={chunk.handleAiAutocomplete}
        type="button"
      >
        <Wand2 className="mr-1.5 h-3.5 w-3.5" />
        {chunk.isGenerating ? 'Preenchendo...' : 'Preencher com IA'}
      </Button>
    </div>
  )
}
