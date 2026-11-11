import { BrainCog } from 'lucide-react'
import Subheader from './subheader'

export default function HomeText() {
  return (
    <div className="w-full max-w-181.5 space-y-6">
      <Subheader />

      <div className="flex w-full items-center gap-4 rounded-full border bg-metod px-3 py-2 font-semibold text-[11px] text-text-badge uppercase leading-3.5 tracking-[0.55px] sm:max-w-100 dark:border-chart-2/12 dark:bg-muted">
        <BrainCog className="h-4 w-4 shrink-0" />

        <p className="text-wrap">
          Método de baixo ativo • Retenção de longo prazo
        </p>
      </div>

      <div className="space-y-4">
        <h1 className="font-bold font-heading text-2xl text-text-foreground leading-8 tracking-[-1px] sm:text-3xl md:text-[40px] md:leading-12 dark:text-white">
          Aprenda idiomas no ritmo que o seu cérebro{' '}
          <span className="relative inline-block text-[#6E44FF] italic drop-shadow-[0_0_16px_rgba(184,146,255,0.35)] dark:bg-linear-to-r dark:from-[#B892FF] dark:to-[#FFC2E2] dark:bg-clip-text dark:text-transparent">
            realmente memoriza
            {/* Linha decorativa inferior */}
            <span className="absolute bottom-0 left-0 h-0.75 w-full rounded-full bg-[#6E44FF]/30 dark:bg-[#8557FF]/40" />
          </span>
          .
        </h1>
        <p className="text-description text-sm md:text-lg md:leading-7">
          Apenas 5 a 8 minutos diários ancorados em blocos reais de conversação
          (chunks), recall ativo imediato e algoritmo espaçado matematicamente
          calibrado pela neurociência.
        </p>
      </div>
    </div>
  )
}
