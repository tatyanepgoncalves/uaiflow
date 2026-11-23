import { ArrowRight, Layers3 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/user-context'

interface StudyContextCardProps {
  context: UserContext
}

export default function StudyContextCard({ context }: StudyContextCardProps) {
  const languageFlag = context.language.accent?.flag || context.language.code
  const interests = context.interests ?? []

  return (
    <article className="border-border bg-card relative flex min-w-0 flex-col overflow-hidden rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md dark:border-white/10">
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-x-0 top-0 h-1',
          context.dailyGoalChunks > 0 ? 'bg-primary' : 'bg-muted-foreground/30'
        )}
      />

      <div className="flex items-start justify-between gap-3 pt-1">
        <span className="bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-semibold">
          {languageFlag} {context.language.name}
        </span>
        <span className="bg-muted text-muted-foreground rounded-md px-2 py-1 text-xs font-semibold">
          {context.currentLevel}
        </span>
      </div>

      <h3 className="font-heading text-foreground mt-4 text-xl leading-snug font-bold">
        {context.title}
      </h3>
      {context.description ? (
        <p className="text-muted-foreground mt-2 line-clamp-3 text-sm leading-relaxed">
          {context.description}
        </p>
      ) : null}

      {interests.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {interests.slice(0, 3).map((interest: string) => (
            <span
              className="border-primary/15 bg-primary/5 text-primary rounded-md border px-2 py-1 text-xs"
              key={interest}
            >
              {interest}
            </span>
          ))}
          {interests.length > 3 && (
            <span className="text-muted-foreground px-1 py-1 text-xs">
              +{interests.length - 3}
            </span>
          )}
        </div>
      )}

      <div className="text-muted-foreground mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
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
