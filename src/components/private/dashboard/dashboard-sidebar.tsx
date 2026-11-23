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
      <section className="border-border bg-card rounded-2xl border p-5 shadow-sm dark:border-white/10">
        <div className="flex items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs font-semibold tracking-wide">
            SEU ACERVO ATIVO
          </p>
          <BookOpen aria-hidden="true" className="text-primary size-4" />
        </div>
        <h2 className="font-heading text-foreground mt-3 text-2xl font-bold">
          {totalChunks.toLocaleString('pt-BR')} chunks
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">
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
                    <span className="text-foreground flex min-w-0 items-center gap-2">
                      <span aria-hidden="true">{language.flag}</span>
                      <span className="truncate">{language.name}</span>
                    </span>
                    <span className="text-muted-foreground shrink-0">
                      {language.totalChunks.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <div
                    aria-label={`${language.name}: ${share}% do acervo`}
                    className="bg-muted h-2 overflow-hidden rounded-full"
                    role="img"
                  >
                    <div
                      className="bg-primary h-full rounded-full transition-[width]"
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="text-muted-foreground mt-4 text-sm">
            Ative um contexto para acompanhar seus chunks por idioma.
          </p>
        )}
      </section>

      <section className="border-border bg-card rounded-2xl border p-5 shadow-sm dark:border-white/10">
        <div className="flex items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs font-semibold tracking-wide">
            CONTEXTO SELECIONADO
          </p>
          <span className="bg-primary/10 text-primary rounded-full px-2.5 py-1 text-xs font-medium">
            {selectedContext?.currentLevel ?? '—'}
          </span>
        </div>
        {selectedContext ? (
          <>
            <h2 className="font-heading text-foreground mt-3 text-xl font-bold">
              {selectedContext.title || selectedContext.title}
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              {selectedContext.language.accent?.flag}{' '}
              {selectedContext.language.name}
            </p>
            <p className="text-muted-foreground mt-2 text-sm">
              Objetivo: {selectedContext.goalLevel}
              {selectedContext.isActive
                ? ` · Meta de ${selectedContext.dailyGoalChunks} ${
                    selectedContext.dailyGoalChunks === 1 ? 'chunk' : 'chunks'
                  } por dia`
                : ' · Em incubação'}
            </p>
            <Link
              className="text-primary hover:text-primary-hover mt-4 inline-flex items-center gap-1 text-sm font-semibold"
              href="/contextos"
            >
              Ver contexto
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </>
        ) : (
          <p className="text-muted-foreground mt-3 text-sm">
            Selecione um contexto no cabeçalho para ver os detalhes dele aqui.
          </p>
        )}
      </section>

      <section className="border-primary/15 bg-primary/5 dark:bg-primary/10 rounded-2xl border p-5">
        <div className="flex items-center gap-2">
          <span className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full">
            <Sparkles aria-hidden="true" className="size-4" />
          </span>
          <h2 className="font-heading text-foreground text-lg font-bold">
            Dica de aprendizagem
          </h2>
        </div>
        <p className="text-foreground/80 mt-3 text-sm leading-relaxed">
          Pratique com frases ligadas à sua rotina. Voltar ao mesmo tema em
          diferentes situações ajuda a construir um vocabulário mais útil.
        </p>
        <p className="border-primary/10 text-muted-foreground mt-3 flex items-center gap-1.5 border-t pt-3 text-xs">
          <Lightbulb aria-hidden="true" className="text-primary size-3.5" />
          Escolha um contexto e comece por uma expressão.
        </p>
      </section>
    </aside>
  )
}
