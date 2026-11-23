import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import type { CEFRLevel } from '@/types/uaiFlow'
import ButtonTabs from '../button-tabs'
import { CEFR_LEVELS } from '../data'

interface NivelCefrProps {
  currentLevel: string
  handleBackTab?: () => void
  handleNextTab?: () => void
  isLastTab: boolean
  isNextDisabled: boolean

  setCurrentLevel: (level: CEFRLevel) => void
  setTargetLevel: (level: CEFRLevel) => void
  targetLevel: string
}

export default function NivelCefr({
  currentLevel,
  setCurrentLevel,
  targetLevel,
  setTargetLevel,
  handleBackTab,
  handleNextTab,
  isNextDisabled,
  isLastTab,
}: NivelCefrProps) {
  return (
    <section className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ECE5FD] dark:bg-[#551EE7]/20">
          <span className="text-xs font-bold text-[#551EE7] dark:text-[#a388ff]">
            6
          </span>
        </div>
        <div>
          <h3 className="font-heading text-base font-bold text-zinc-900 sm:text-lg dark:text-zinc-100">
            Seu Nível CEFR Atual vs. Meta que Quer Atingir
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            A escala europeia CEFR (A1 a C2) calibra a complexidade dos blocos e
            a exigência de precisão gramatical.
          </p>
        </div>
      </div>

      {/* CURRENT LEVEL */}
      <div className="space-y-2">
        <Label className="text-sm font-semibold text-zinc-300">
          Onde você está hoje no idioma
        </Label>
        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
          {CEFR_LEVELS.map((item) => {
            const isSelected = currentLevel === item.level
            return (
              <button
                className={cn(
                  'relative rounded-2xl border p-3.5 text-left transition-all duration-200',
                  isSelected
                    ? 'border-indigo-500 bg-indigo-950/60 text-white shadow-md ring-1 shadow-indigo-500/10 ring-indigo-500'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-200'
                )}
                key={item.level}
                // biome-ignore lint/performance/noJsxPropsBind: it's necessary
                onClick={() => setCurrentLevel(item.level as CEFRLevel)}
                type="button"
              >
                <div className="flex items-center justify-between">
                  <h2
                    className={cn(
                      'truncate text-sm font-black',
                      isSelected ? 'text-indigo-300' : 'text-zinc-200'
                    )}
                  >
                    {item.title}
                  </h2>
                </div>
                <p
                  className={cn(
                    'mt-1.5 text-[11px] leading-tight text-wrap lg:sr-only',
                    isSelected ? 'text-zinc-300' : 'text-zinc-400'
                  )}
                >
                  {item.desc}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* TARGET LEVEL */}
      <div className="space-y-2 pt-2">
        <Label className="text-sm font-semibold text-zinc-300">
          Qual o seu objetivo CEFR alvo
        </Label>
        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
          {CEFR_LEVELS.map((item) => {
            const isSelected = targetLevel === item.level
            return (
              <button
                className={cn(
                  'relative rounded-2xl border p-3.5 text-left transition-all duration-200',
                  isSelected
                    ? 'border-emerald-500 bg-emerald-950/60 text-white shadow-md ring-1 shadow-emerald-500/10 ring-emerald-500'
                    : 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-zinc-200'
                )}
                key={item.level}
                // biome-ignore lint/performance/noJsxPropsBind: it's necessary
                onClick={() => setTargetLevel(item.level as CEFRLevel)}
                type="button"
              >
                <div className="flex items-center justify-between">
                  <h2
                    className={cn(
                      'truncate text-sm font-black',
                      isSelected ? 'text-emerald-300' : 'text-zinc-200'
                    )}
                  >
                    {item.title}
                  </h2>
                </div>
                <p
                  className={cn(
                    'mt-1.5 text-[11px] leading-tight text-wrap lg:sr-only',
                    isSelected ? 'text-zinc-300' : 'text-zinc-400'
                  )}
                >
                  {item.desc}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      <Separator className="my-4 bg-zinc-800" />

      {/* NAVEGAÇÃO DA ABA */}
      <ButtonTabs
        handleBackTab={handleBackTab}
        handleNextTab={handleNextTab}
        isLastTab={isLastTab}
        isNextDisabled={isNextDisabled}
      />
    </section>
  )
}
