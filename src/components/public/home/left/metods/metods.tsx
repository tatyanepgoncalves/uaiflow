import Image from 'next/image'
import ActiveRecall from '@/assets/icons/active-recall.svg'
import ActiveRecallDark from '@/assets/icons/active-recall-dark.svg'
import Algoritmo from '@/assets/icons/algoritmo.svg'
import AlgoritmoDark from '@/assets/icons/algoritmo-dark.svg'
import Chat from '@/assets/icons/chat.svg'
import ChatDark from '@/assets/icons/chat-dark.svg'
import Clock from '@/assets/icons/clock.svg'
import ClockDark from '@/assets/icons/clock-dark.svg'
import Fire from '@/assets/icons/fire.svg'
import FireDark from '@/assets/icons/fire-dark.svg'
import FireIcon from '@/assets/icons/fire-icon.svg'
import { Card } from '@/components/ui/card'

export default function Metods() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* ACTIVE RECALL */}
      <Card className="w-full max-w-70 border-0 p-4 dark:border dark:border-border/12">
        <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-muted dark:border dark:border-text-badge/12 dark:text-text-badge">
          <Image
            alt="Active Recall"
            className="block h-6 w-6 shrink-0 dark:hidden"
            src={Chat}
          />
          <Image
            alt="Active Recall"
            className="hidden h-6 w-6 shrink-0 dark:block"
            height={100}
            src={ChatDark}
            width={100}
          />
        </div>

        <div className="space-y-1.75">
          <h3 className="font-semibold text-lg text-text-foreground">
            Active Recall
          </h3>
          <p className="text-md text-text-tertiary leading-5">
            Produção ativa guiada em vez de releitura passiva. Seu córtex
            reconstrói o padrão instantaneamente.
          </p>
        </div>

        <div className="flex items-center gap-2 text-primary-hover">
          <Image
            alt="Active Recall"
            className="block h-4 w-4 dark:hidden"
            src={ActiveRecall}
          />
          <Image
            alt="Active Recall"
            className="hidden h-4 w-4 dark:block"
            height={100}
            src={ActiveRecallDark}
            width={100}
          />

          <p className="font-medium text-[11px] leading-3.5">
            3.4x mais retenção
          </p>
        </div>
      </Card>

      {/* ALGORITMO */}
      <Card className="w-full max-w-70 border-0 p-4 dark:border dark:border-border/12">
        <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-chart-3/30 dark:border dark:border-vibrant-rose/25 dark:bg-vibrant-rose/15">
          <Image
            alt="Algoritmo"
            className="block h-6 w-6 shrink-0 dark:hidden"
            src={Clock}
          />
          <Image
            alt="Algoritmo"
            className="hidden h-6 w-6 shrink-0 dark:block"
            height={100}
            src={ClockDark}
            width={100}
          />
        </div>

        <div className="space-y-1.75">
          <h3 className="font-semibold text-lg text-text-foreground">
            Algoritmo SM-2
          </h3>
          <p className="text-md text-text-tertiary leading-5">
            Intervalos preditivos reativam a memória sináptica segundos antes da
            curva de esquecimento natural ocorrer.
          </p>
        </div>

        <div className="flex items-center gap-2 text-chart-6 dark:text-vibrant-rose">
          <Image
            alt="Algoritmo"
            className="block h-4 w-4 dark:hidden"
            src={Algoritmo}
          />
          <Image
            alt="Algoritmo"
            className="hidden h-4 w-4 dark:block"
            height={100}
            src={AlgoritmoDark}
            width={100}
          />

          <p className="font-medium text-[11px] leading-3.5">
            Cadência adaptativa
          </p>
        </div>
      </Card>

      {/* Mielinização */}
      <Card className="w-full max-w-70 border-0 p-4 dark:border dark:border-border/12">
        <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-muted dark:border dark:border-warning/25 dark:bg-warning/15">
          <Image
            alt="Algoritmo"
            className="block h-6 w-6 shrink-0"
            src={FireIcon}
          />
        </div>

        <div className="space-y-1.75">
          <h3 className="font-semibold text-lg text-text-foreground">
            Mielinização
          </h3>
          <p className="text-md text-text-tertiary leading-5">
            Micro-hábitos diários de 6 minutos reforçam as bainhas neuronais sem
            causar exaustão mental ou ansiedade.
          </p>
        </div>

        <div className="flex items-center gap-2 text-chart-6 dark:text-warning">
          <Image
            alt="Algoritmo"
            className="block h-4 w-4 dark:hidden"
            src={Fire}
          />
          <Image
            alt="Algoritmo"
            className="hidden h-4 w-4 dark:block"
            height={100}
            src={FireDark}
            width={100}
          />

          <p className="font-medium text-[11px] leading-3.5">
            Microlearning contínuo
          </p>
        </div>
      </Card>
    </div>
  )
}
