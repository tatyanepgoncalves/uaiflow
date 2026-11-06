'use client'

import { ArrowRight, CheckCircle2, Compass, Sparkles, Zap } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useGenerateAiChunks } from '@/hooks/aprendizagem/use-generate-ai-chunks'

interface PracticeCompletedProps {
  topics: string[]
  userContextId?: string
}

export default function PracticeCompleted({
  topics,
  userContextId,
}: PracticeCompletedProps) {
  const { generateChunks, isGenerating } = useGenerateAiChunks({
    topics,
    userContextId,
  })

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      {/* 1. Header de Meta Concluída */}
      <div className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#15102a]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-100 text-[#551EE7] dark:bg-[#551EE7]/20 dark:text-[#B892FF]">
          <CheckCircle2 className="size-10" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-bold text-emerald-600 text-xs dark:text-emerald-400">
            <Zap className="size-3.5" /> NEURO-OTIMIZAÇÃO SRS ATIVA
          </div>
          <h2 className="font-bold font-serif text-3xl text-zinc-900 dark:text-white">
            Sua cota sináptica de hoje está 100% consolidada!
          </h2>
          <p className="mx-auto max-w-lg text-sm text-zinc-500 dark:text-zinc-400">
            Parabéns! De acordo com a curva de esquecimento de Ebbinghaus, suas
            sinapses se estabilizarão durante o repouso.
          </p>
        </div>
      </div>

      {/* 2. Caminhos Alternativos & Geração de Chunks por IA */}
      <div className="space-y-4">
        <h3 className="font-bold text-sm text-zinc-700 dark:text-zinc-300">
          O que você deseja fazer a seguir?
        </h3>

        {/* Grid ajustado com os 2 cards lado a lado */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Adicionar Novos Chunks Manualmente */}
          <Card className="flex flex-col justify-between space-y-4 rounded-3xl border-zinc-200 p-6 dark:border-white/10 dark:bg-[#15102a]">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-[#551EE7] dark:bg-purple-950/40 dark:text-[#B892FF]">
                <Compass className="size-6" />
              </div>
              <h4 className="font-bold text-lg text-zinc-900 dark:text-white">
                Adicionar Novos Chunks
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed dark:text-zinc-400">
                Ouviu uma expressão marcante em uma reunião ou leitura hoje?
                Adicione ao seu banco para treinar amanhã.
              </p>
            </div>
            <Button
              className="w-full rounded-full border-zinc-300 dark:border-white/10"
              render={<Link href="/acervo" />}
              variant="outline"
            >
              Explorar Meu Acervo <ArrowRight className="ml-2 size-4" />
            </Button>
          </Card>

          {/* Card 2: Gerar Chunks Automaticamente com IA */}
          <Card className="flex flex-col justify-between space-y-4 rounded-3xl border-purple-200 bg-linear-to-b from-purple-50/50 to-white p-6 dark:border-[#7A52FF]/30 dark:bg-[#15102a]">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#551EE7] text-white shadow-[#551EE7]/25 shadow-md">
                <Sparkles className="size-6" />
              </div>
              <h4 className="font-bold text-lg text-zinc-900 dark:text-white">
                Gerar Chunks com IA
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed dark:text-zinc-400">
                Deixe nossa inteligência artificial criar blocos lexicais
                personalizados com base nos seus objetivos e interesses.
              </p>
            </div>
            <Button
              className="w-full rounded-full bg-linear-to-r from-[#8557FF] to-[#6E44FF] font-semibold text-white shadow-[#6E44FF]/25 shadow-md hover:opacity-90"
              disabled={isGenerating}
              onClick={generateChunks}
            >
              <Sparkles className="mr-2 size-4" />
              {isGenerating ? 'Gerando Chunks...' : 'Gerar Chunks com IA ✨'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
