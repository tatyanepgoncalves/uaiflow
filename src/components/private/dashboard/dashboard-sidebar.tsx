import { ArrowRight, BookOpen, Lightbulb, Sparkles } from 'lucide-react'
import Link from 'next/link'
import type { UserContext } from '@/types/user-context'

interface DashboardSidebarProps {
  languages: Array<{
    flag: string
    id: string
    name: string
    totalChunks: number
  }>
  selectedContext?: UserContext
  totalChunks: number
}

export default function DashboardSidebar({
  languages,
  selectedContext,
  totalChunks,
}: DashboardSidebarProps) {
  return (
    <aside aria-label="Resumo da aprendizagem" className="space-y-4">
      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm dark:border-white/10">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold text-muted-foreground text-xs tracking-wide">
            SEU ACERVO ATIVO
          </p>
          <BookOpen aria-hidden="true" className="size-4 text-primary" />
        </div>
        <h2 className="mt-3 font-bold font-heading text-2xl text-foreground">
          {totalChunks.toLocaleString('pt-BR')} chunks
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          {selectedContext
            ? `Disponíveis em ${selectedContext.language.name}.`
            : 'Selecione um contexto para ver seu acervo.'}
        </p>

        {languages.length > 0 ? (
          <ul className="mt-5 space-y-4">
            {languages.map((language) => {
              const share =
                totalChunks > 0
                  ? Math.round((language.totalChunks / totalChunks) * 100)
                  : 0

              return (
                <li key={language.id}>
                  <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                    <span className="flex min-w-0 items-center gap-2 text-foreground">
                      <span aria-hidden="true">{language.flag}</span>
                      <span className="truncate">{language.name}</span>
                    </span>
                    <span className="shrink-0 text-muted-foreground">
                      {language.totalChunks.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <div
                    aria-label={`${language.name}: ${share}% do acervo`}
                    className="h-2 overflow-hidden rounded-full bg-muted"
                    role="img"
                  >
                    <div
                      className="h-full rounded-full bg-primary transition-[width]"
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-4 text-muted-foreground text-sm">
            Ative um contexto para acompanhar seus chunks por idioma.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-sm dark:border-white/10">
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold text-muted-foreground text-xs tracking-wide">
            CONTEXTO SELECIONADO
          </p>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary text-xs">
            {selectedContext?.currentLevel ?? '—'}
          </span>
        </div>
        {selectedContext ? (
          <>
            <h2 className="mt-3 font-bold font-heading text-foreground text-xl">
              {selectedContext.title || selectedContext.name}
            </h2>
            <p className="mt-1 text-muted-foreground text-sm">
              {selectedContext.language.accent.flag}{' '}
              {selectedContext.language.name}
            </p>
            <p className="mt-2 text-muted-foreground text-sm">
              Objetivo: {selectedContext.goalLevel}
              {selectedContext.isActive
                ? ` · Meta de ${selectedContext.dailyGoalChunks} ${
                    selectedContext.dailyGoalChunks === 1 ? 'chunk' : 'chunks'
                  } por dia`
                : ' · Em incubação'}
            </p>
            <Link
              className="mt-4 inline-flex items-center gap-1 font-semibold text-primary text-sm hover:text-primary-hover"
              href="/contextos"
            >
              Ver contexto
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </>
        ) : (
          <p className="mt-3 text-muted-foreground text-sm">
            Selecione um contexto no cabeçalho para ver os detalhes dele aqui.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-primary/15 bg-primary/5 p-5 dark:bg-primary/10">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Sparkles aria-hidden="true" className="size-4" />
          </span>
          <h2 className="font-bold font-heading text-foreground text-lg">
            Dica de aprendizagem
          </h2>
        </div>
        <p className="mt-3 text-foreground/80 text-sm leading-relaxed">
          Pratique com frases ligadas à sua rotina. Voltar ao mesmo tema em
          diferentes situações ajuda a construir um vocabulário mais útil.
        </p>
        <p className="mt-3 flex items-center gap-1.5 border-primary/10 border-t pt-3 text-muted-foreground text-xs">
          <Lightbulb aria-hidden="true" className="size-3.5 text-primary" />
          Escolha um contexto e comece por uma expressão.
        </p>
      </section>
    </aside>
  )
}
