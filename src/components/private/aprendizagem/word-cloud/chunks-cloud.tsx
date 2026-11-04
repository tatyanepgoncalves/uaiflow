import { ChunkPracticeItem } from "@/hooks/chunks/use-word-cloud-practice"
import { levelBadgeStyles } from "@/lib/level-badge-styles-cefr"
import { CheckCircle2 } from "lucide-react"
import { motion } from 'framer-motion'

interface ChunksCloudProps {
  shuffledChunks: ChunkPracticeItem[]
  selectedChunk: ChunkPracticeItem | null
  completedIds: string[]
  handleSelect: (chunk: ChunkPracticeItem) => void
}

export default function ChunksCloud({ shuffledChunks, selectedChunk, completedIds, handleSelect }: ChunksCloudProps) {
  return (
    <div className="flex flex-1 flex-wrap items-center justify-center border rounded-3xl w-full shadow-sm min-h-95 border-zinc-200/80 bg-zinc-50/50 p-8 backdrop-blur-sm sm:gap-4 dark:border-[#2e1d54]/40 dark:bg-[#130d24]/40">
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
              {isCompleted ? (
                <CheckCircle2 className="inline-block h-4 w-4 shrink-0 text-emerald-500" />
              ) : null}
            </motion.button>
          )
        })}
    </div>
  )
}
