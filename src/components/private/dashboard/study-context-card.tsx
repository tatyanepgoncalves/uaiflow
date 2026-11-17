import { ArrowRight, Layers3 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/user-context'

interface StudyContextCardProps {
  context: UserContext
}

export default function StudyContextCard({ context }: StudyContextCardProps) {
  const languageFlag = context.language.accent.flag || context.language.code

  return (
    <article className="relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md dark:border-white/10">
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 h-1',
          context.dailyGoalChunks > 0 ? 'bg-primary' : 'bg-muted-foreground/30'
        )}
      />

      <div className="flex items-start justify-between gap-3 pt-1">
        <span className="rounded-full bg-primary/10 px-2.5 py-1 font-semibold text-primary text-xs">
          {languageFlag} {context.language.name}
        </span>
        <span className="rounded-md bg-muted px-2 py-1 font-semibold text-muted-foreground text-xs">
          {context.currentLevel}
        </span>
      </div>

      <h3 className="mt-4 font-bold font-heading text-foreground text-xl leading-snug">
        {context.title || context.name}
      </h3>
      {context.description ? (
        <p className="mt-2 line-clamp-3 text-muted-foreground text-sm leading-relaxed">
          {context.description}
        </p>
      ) : null}

      {context.interests.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {context.interests.slice(0, 3).map((interest: string) => (
            <span
              className="rounded-md border border-primary/15 bg-primary/5 px-2 py-1 text-primary text-xs"
              key={interest}
            >
              {interest}
            </span>
          ))}
          {context.interests.length > 3 && (
            <span className="px-1 py-1 text-muted-foreground text-xs">
              +{context.interests.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-muted-foreground text-sm">
        <span className="inline-flex items-center gap-1.5">
          <Layers3 aria-hidden="true" className="size-4" />
          {context.language.totalChunks.toLocaleString('pt-BR')} chunks
        </span>
        <span>
          Meta: {context.dailyGoalChunks}{' '}
          {context.dailyGoalChunks === 1 ? 'chunk/dia' : 'chunks/dia'}
        </span>
      </div>
      <Button
        className="mt-4 w-full rounded-full"
        render={<Link href="/central-de-aprendizado" />}
      >
        Iniciar prática
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </article>
  )
}
