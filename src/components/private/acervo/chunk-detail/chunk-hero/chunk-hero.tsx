import DeleteChunkAlert from '@/components/dialogs/delete-chunk-alert'
import EditChunkDialog from '@/components/dialogs/edit-chunk/edit-chunk-dialog'
import type { Chunks } from '@/types/chunks'
import AudioTriggerControls from './audio-trigger-controls'

interface ChunkHeroProps {
  chunk: Chunks
  isEditing: boolean
}

export default function ChunkHero({ chunk, isEditing }: ChunkHeroProps) {
  const accentName = chunk.language.accent.name
  const meaningText = Array.isArray(chunk.meaning)
    ? chunk.meaning.join('\n')
    : chunk.meaning

  return (
    <div className="border-border/90 bg-card relative overflow-hidden rounded-xl border p-4 shadow-xs dark:border-zinc-800/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-purple-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <div className="relative space-y-6">
        <header className="flex items-center justify-between gap-1 sm:gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-purple-500/25 bg-purple-500/10 px-2 py-0.5 text-xs font-semibold text-purple-800 sm:px-3.5 sm:py-1.5 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-200">
            <span className="font-mono text-xs font-extrabold uppercase">
              {chunk.language.code}
            </span>
            <span className="max-sm:sr-only">
              {chunk.language.name}
              <span className="max-sm:sr-only">
                {accentName ? ` • ${accentName}` : ''}
              </span>
            </span>
          </p>

          <div className="flex items-center gap-2">
            <AudioTriggerControls
              isEditing={isEditing}
              languageFocus={accentName || chunk.language.name}
              textToSpeak={chunk.expression}
            />

            <EditChunkDialog chunk={chunk} />
            <DeleteChunkAlert chunk={chunk} />
          </div>
        </header>

        <div className="space-y-3">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-balance uppercase sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="bg-linear-to-r from-purple-700 via-purple-600 to-violet-600 bg-clip-text text-transparent dark:from-purple-300 dark:via-violet-300 dark:to-purple-200">
              {chunk.expression}
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-2.5">
            {chunk.associativePhoneticMethod ? (
              <p className="text-muted-foreground text-xs sm:text-sm">
                {chunk.associativePhoneticMethod}
              </p>
            ) : null}
          </div>

          <div>
            {Array.isArray(chunk.meaning)
              ? chunk.meaning.map((meaning) => (
                  <p
                    className="text-muted-foreground block text-sm leading-relaxed whitespace-pre-wrap italic sm:text-base"
                    key={meaning}
                  >
                    {meaning}
                  </p>
                ))
              : chunk.meaning}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap italic sm:text-base">
            {meaningText}
          </p>
        </div>
      </div>
    </div>
  )
}
