'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'

export interface ChunkPracticeItem {
  associativePhoneticMethod: string
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  exampleSentence: string
  expression: string
  id: string
  meaning: string
  type: string
}

interface WordCloudPracticeProps {
  chunks: ChunkPracticeItem[]
  onCompleteChunk?: (chunkId: string, userInput: string) => void
}

// Estilos dinâmicos baseados na complexidade do Chunk ou retenção
const levelBadgeStyles = {
  A1: 'text-xs px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  A2: 'text-sm px-3.5 py-1.5 bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
  B1: 'text-base px-4 py-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
  B2: 'text-lg px-4.5 py-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20 font-medium',
  C1: 'text-xl px-5 py-2.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 font-semibold',
  C2: 'text-2xl px-6 py-3 bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20 font-bold',
}

export default function WordCloudPractice({
  chunks,
  onCompleteChunk,
}: WordCloudPracticeProps) {
  const [selectedChunk, setSelectedChunk] = useState<ChunkPracticeItem | null>(
    null
  )
  const [completedIds, setCompletedIds] = useState<string[]>([])
  const [userInput, setUserInput] = useState('')

  // Embaralha levemente as posições para criar o efeito orgânico de nuvem
  const shuffledChunks = useMemo(
    () => [...chunks].sort(() => Math.random() - 0.5),
    [chunks]
  )

  const handleSelect = (chunk: ChunkPracticeItem) => {
    if (completedIds.includes(chunk.id)) {
      return
    }
    setSelectedChunk(chunk)
    setUserInput('')
  }

  const handlePracticeSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!(selectedChunk && userInput.trim())) {
      return
    }

    if (onCompleteChunk) {
      onCompleteChunk(selectedChunk.id, userInput)
    }

    setCompletedIds((prev) => [...prev, selectedChunk.id])
    setSelectedChunk(null)
    setUserInput('')
  }

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl flex-col justify-between p-6">
      {/* Cabeçalho de Orientação */}
      <div className="mb-8 space-y-2 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 font-semibold text-purple-700 text-xs uppercase tracking-wider dark:bg-purple-950/50 dark:text-purple-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Ativação Neuro-Associativa</span>
        </div>
        <h1 className="font-extrabold text-3xl text-zinc-900 sm:text-4xl dark:text-white">
          Nuvem de Chunks Diários
        </h1>
        <p className="mx-auto max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
          Selecione uma expressão em destaque na nuvem para iniciar o resgate
          ativo e construir sua frase de contexto.
        </p>
      </div>

      {/* ÁREA DA NUVEM DE PALAVRAS */}
      <div className="flex min-h-95 flex-1 flex-wrap items-center justify-center gap-3 rounded-3xl border border-zinc-200/80 bg-zinc-50/50 p-8 backdrop-blur-sm sm:gap-4 dark:border-[#2e1d54]/40 dark:bg-[#130d24]/40">
        {shuffledChunks.map((chunk, index) => {
          const isCompleted = completedIds.includes(chunk.id)
          const isSelected = selectedChunk?.id === chunk.id
          const styleClass =
            levelBadgeStyles[chunk.cefrLevel] || levelBadgeStyles.A1

          return (
            <motion.button
              animate={{
                opacity: isCompleted ? 0.4 : 1,
                scale: isSelected ? 1.1 : 1,
                y: [0, index % 2 === 0 ? -4 : 4, 0],
              }}
              className={`group relative flex cursor-pointer select-none items-center gap-2 rounded-2xl border transition-all duration-300 ${styleClass} ${
                isCompleted
                  ? 'cursor-not-allowed border-zinc-300 line-through opacity-40 dark:border-zinc-800'
                  : 'hover:shadow-lg hover:shadow-purple-500/10'
              } ${isSelected ? 'shadow-xl ring-2 ring-purple-500' : ''}`}
              disabled={isCompleted}
              initial={{ opacity: 0, scale: 0.8 }}
              key={chunk.id}
              onClick={() => handleSelect(chunk)}
              transition={{
                scale: { duration: 0.2 },
                y: {
                  duration: 3 + (index % 3),
                  ease: 'easeInOut',
                  repeat: Number.POSITIVE_INFINITY,
                },
              }}
              whileHover={isCompleted ? {} : { scale: 1.08, zIndex: 10 }}
            >
              <span>{chunk.expression}</span>
              {isCompleted && (
                <CheckCircle2 className="inline-block h-4 w-4 shrink-0 text-emerald-500" />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* MODAL / PAINEL INFERIOR DE PRÁTICA DO CHUNK SELECIONADO */}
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
                <button
                  className="text-sm text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
                  onClick={() => setSelectedChunk(null)}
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
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder={`Ex: Write a sentence using "${selectedChunk.expression}"...`}
                    type="text"
                    value={userInput}
                  />
                  <Button
                    className="rounded-xl bg-purple-600 px-5 text-white hover:bg-purple-700"
                    disabled={!userInput.trim()}
                    type="submit"
                  >
                    <span>Enviar</span>
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
