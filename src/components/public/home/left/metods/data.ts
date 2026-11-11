import ActiveRecall from '@/assets/icons/active-recall.svg'
import ActiveRecallDark from '@/assets/icons/active-recall-dark.svg'
import Algoritmo from '@/assets/icons/algoritmo.svg'
import AlgoritmoDark from '@/assets/icons/algoritmo-dark.svg'
import Chat from '@/assets/icons/chat.svg'
import ChatDark from '@/assets/icons/chat-dark.svg'
import Clock from '@/assets/icons/clock.svg'
import ClockDark from '@/assets/icons/clock-dark.svg'
import Fire from '@/assets/icons/fire.svg'
import Stars from '@/assets/icons/stars.svg'

export interface Method {
  description: string
  image: {
    dark: string
    light: string
    className: string
  }
  info: {
    className: string
    icon: {
      dark: string
      light: string
    }
    text: string
  }
  title: string
}

export const METHODS: Method[] = [
  {
    description:
      'Produção ativa guiada em vez de releitura passiva. Seu córtex reconstrói o padrão instantaneamente.',
    image: {
      className: 'bg-muted dark:border-text-badge/12 dark:text-text-badge',
      dark: ChatDark,
      light: Chat,
    },
    info: {
      className: 'text-primary-hover',

      icon: {
        dark: ActiveRecallDark,
        light: ActiveRecall,
      },
      text: '3.4x mais retenção',
    },
    title: 'Active Recall',
  },
  {
    description:
      'Intervalos preditivos reativam a memória sináptica segundos antes da curva de esquecimento natural ocorrer.',
    image: {
      className:
        'bg-chart-3/30 dark:border-vibrant-rose/25 dark:bg-vibrant-rose/15',
      dark: ClockDark,
      light: Clock,
    },
    info: {
      className: 'text-chart-6 dark:text-vibrant-rose',
      icon: {
        dark: AlgoritmoDark,
        light: Algoritmo,
      },
      text: 'Cadência Adaptativa',
    },
    title: 'Algoritmo SM-2',
  },
  {
    description:
      'Micro-hábitos diários de 6 minutos reforçam as bainhas neuronais sem causar exaustão mental ou ansiedade.',
    image: {
      className: 'bg-muted dark:border-warning/25 dark:bg-warning/15',
      dark: '',
      light: Fire,
    },
    info: {
      className: 'text-chart-6 dark:text-warning',

      icon: {
        dark: '',
        light: Stars,
      },
      text: 'Microlearning contínuo',
    },
    title: 'Mielinização',
  },
]
