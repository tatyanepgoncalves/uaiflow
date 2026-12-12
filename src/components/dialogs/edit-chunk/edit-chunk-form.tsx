import type useEditChunkForm from '@/hooks/dialogs/use-edit-chunk-form'
import type { Chunks } from '@/types/chunks'
import BlockExemplesContext from './fields/block-exemples-context'
import BlockIdentificacaoClassificacao from './fields/block-identificacao-classificacao'
import BlockMeaningExample from './fields/block-meaning-example'
import BlockMemoryContextGrammar from './fields/block-memory-context-grammar'

export type EditChunkFormController = ReturnType<typeof useEditChunkForm>

interface EditChunkFormProps {
  chunk: Chunks
  form: EditChunkFormController
  formId: string
}

const fieldControlClass =
  'w-full border-zinc-300 bg-white/90 text-zinc-900 placeholder:text-zinc-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/30 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:placeholder:text-zinc-500'

export default function EditChunkForm({
  chunk,
  form,
  formId,
}: EditChunkFormProps) {
  const { values: state, setField } = form
  const fieldId = (name: string) => `${form.id}-${name}`
  const setBlockField = setField as (
    field: keyof typeof state,
    value: unknown
  ) => void

  return (
    <form
      className="no-scrollbar max-h-[65dvh] space-y-6 overflow-y-auto px-1 py-1"
      id={formId}
      onSubmit={form.handleSubmit}
    >
      <BlockIdentificacaoClassificacao
        fieldControlClass={fieldControlClass}
        fieldId={fieldId}
        setField={setBlockField}
        state={state}
      />

      <BlockMeaningExample
        chunk={chunk}
        fieldControlClass={fieldControlClass}
        fieldId={fieldId}
        setField={setBlockField}
        state={state}
      />

      <BlockMemoryContextGrammar
        fieldControlClass={fieldControlClass}
        fieldId={fieldId}
        setField={setBlockField}
        state={state}
      />

      <BlockExemplesContext
        fieldControlClass={fieldControlClass}
        fieldId={fieldId}
        form={{
          isContextExamplesFull: state.contextExamples.length >= 3,
          maxContextExamples: 3,
          handleContextExampleKeyDown: form.handleContextExampleKeyDown,
          addContextExample: form.addContextExample,
          removeContextExample: form.removeContextExample,
        }}
        setField={setBlockField}
        state={state}
      />
    </form>
  )
}
