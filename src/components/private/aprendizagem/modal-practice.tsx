import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { ChangeEvent, FormEvent } from 'react'
import { useCallback } from 'react'
import { Button } from '@/components/ui/button'
import type { ChunkPracticeItem } from '@/hooks/chunks/use-word-cloud-practice'
import AudioTriggerControls from '../acervo/chunk-detail/chunk-hero/audio-trigger-controls'

interface ModalPracticeProps {
  handlePracticeSubmit: (e: FormEvent<HTMLFormElement>) => void
  isCreating: boolean
  selectedChunk: ChunkPracticeItem | null
  setSelectedChunk: (chunk: ChunkPracticeItem | null) => void
  setUserInput: (input: string) => void
  userInput: string
}

export default function ModalPractice({
  selectedChunk,
  setSelectedChunk,
  handlePracticeSubmit,
  isCreating,
  setUserInput,
  userInput,
}: ModalPracticeProps) {
  const handleClose = useCallback(
    () => setSelectedChunk(null),
    [setSelectedChunk]
  )
  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) =>
      setUserInput(event.currentTarget.value),
    [setUserInput]
  )

  return (
    <AnimatePresence>
      {selectedChunk ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-3rem)] max-w-2xl -translate-x-1/2 rounded-3xl border border-purple-500/30 bg-white p-6 shadow-2xl backdrop-blur-xl dark:bg-[#1a1235]"
          exit={{ opacity: 0, y: 40 }}
          initial={{ opacity: 0, y: 40 }}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-semibold text-purple-600 text-xs uppercase tracking-wider dark:text-purple-400">
                  {selectedChunk.type} • {selectedChunk.cefrLevel}
                </span>
                <h3 className="font-bold text-2xl text-zinc-900 dark:text-white">
                  {selectedChunk.expression}
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  💡 <span className="font-medium">Significado:</span>{' '}
                  {selectedChunk.meaning}
                </p>
              </div>

              <AudioTriggerControls
                audioUrl={selectedChunk?.audioUrl || undefined}
                isEditing={false}
                languageFocus={selectedChunk?.language?.accent.name || ''}
                textToSpeak={selectedChunk?.expression || ''}
              />
              <button
                className="text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
                onClick={handleClose}
                type="button"
              >
                ✕
              </button>
            </div>

            {/* Ponte Fonética Mnemônica */}
            {selectedChunk.associativePhoneticMethod ? (
              <div className="rounded-xl border border-purple-200/50 bg-purple-50 p-3 text-purple-800 text-xs dark:border-purple-800/30 dark:bg-[#251842] dark:text-purple-200">
                🗣️ <span className="font-semibold">Ponte Fonética:</span>{' '}
                {selectedChunk.associativePhoneticMethod}
              </div>
            ) : null}

            {/* Frases de Exemplo / Contexto Adicionais */}
            {selectedChunk.contextExamples &&
              selectedChunk.contextExamples.length > 0 && (
                <div className="space-y-1.5 rounded-xl border border-purple-200/50 bg-purple-50/50 p-3 text-xs dark:border-purple-800/30 dark:bg-[#251842]/40">
                  <p className="font-semibold text-purple-900 dark:text-purple-200">
                    📚 Frases de Auxílio (Outros Contextos):
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-zinc-700 dark:text-zinc-300">
                    {selectedChunk.contextExamples.map((ex) => (
                      <li key={`${selectedChunk.slug}-${ex}`}>{ex}</li>
                    ))}
                  </ul>
                </div>
              )}

            {/* Formulário de Produção de Frase (Active Recall) */}
            <form className="space-y-3 pt-2" onSubmit={handlePracticeSubmit}>
              <label
                className="block font-medium text-xs text-zinc-700 dark:text-zinc-300"
                htmlFor="expression"
              >
                Crie uma frase natural utilizando esta expressão:
              </label>
              <div className="flex gap-2">
                <input
                  autoFocus
                  className="flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-purple-900/50 dark:bg-[#120b24] dark:text-white"
                  id="expression"
                  onChange={handleInputChange}
                  placeholder={`Ex: Write a sentence using "${selectedChunk.expression}"...`}
                  type="text"
                  value={userInput}
                />
                <Button
                  className="rounded-xl bg-purple-600 px-5 text-white hover:bg-purple-700"
                  disabled={isCreating || !userInput.trim()}
                  type="submit"
                >
                  <span>{isCreating ? 'Enviando...' : 'Enviar'}</span>
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
