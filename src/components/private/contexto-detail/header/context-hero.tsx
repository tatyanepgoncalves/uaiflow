import { Lightbulb, Plus, Zap } from 'lucide-react'
import Link from 'next/link'
import GenerateAiChunksDialog from '@/components/dialogs/generate-chunks/dialog-generate-chunks'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { UserContext } from '@/types/user-context'
import { Pill, Surface } from '../primitives'
import { ContextActionsMenu } from './context-actions-menu'

interface ContextHeroProps {
  context: UserContext
  isActive: boolean | null
}

export function ContextHero({ context, isActive }: ContextHeroProps) {
  return (
    <Surface
      as="header"
      className={cn(
        'relative overflow-hidden p-5 sm:p-8',
        // Filete em gradiente no topo: aparece só no tema escuro.
        'before:from-primary before:via-primary/30 before:to-danger/70 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-linear-to-r before:opacity-0 dark:before:opacity-100'
      )}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-4 lg:max-w-3xl">
          <ul
            aria-label="Resumo do contexto"
            className="flex flex-wrap items-center gap-2"
          >
            <li>
              <Pill className="text-foreground">
                <span className="border-input rounded-sm border px-1 font-mono text-[10px]">
                  {context.language.accent?.flag}
                </span>
                {context.language.name}
              </Pill>
            </li>
            <li>
              <Pill className="font-semibold" tone="primary">
                {context.currentLevel}
              </Pill>
            </li>

            {isActive ?? (
              <li>
                <Pill tone="success">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-current"
                  />
                  Ativo
                </Pill>
              </li>
            )}
          </ul>

          <h1 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {context.title}
          </h1>

          <p className="border-primary/15 bg-primary/5 flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed sm:text-base">
            <Lightbulb
              aria-hidden="true"
              className="text-primary mt-0.5 size-4 shrink-0"
            />
            <span>
              <strong className="text-primary font-semibold">Descrição:</strong>{' '}
              {context.description}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:pt-2">
          <Link
            className={cn(
              buttonVariants(),
              'shadow-primary/25 rounded-full shadow-lg'
            )}
            href="/central-de-aprendizado"
          >
            <Zap aria-hidden="true" />
            Treinar Chunks ({context.language.totalChunksToReview} hoje)
          </Link>
          {/* Ajuste a rota de criação conforme o seu app. */}
          <GenerateAiChunksDialog
            className={cn(buttonVariants({ variant: 'outline' }), 'px-4')}
            Icon={Plus}
            text="Gerar Chunks"
            userContextId={context.id}
          />
          <ContextActionsMenu slug={context.slug} title={context.title} />
        </div>
      </div>
    </Surface>
  )
}
