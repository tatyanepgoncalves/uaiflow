export const MIN_GOAL = 1
export const MAX_GOAL = 100
export const GOAL_PRESETS = [5, 10, 15, 20, 30]

export type ActivationMode = 'incubation' | 'active'

export const ACTIVATION_MODES: {
  badge?: string
  description: string
  title: string
  value: ActivationMode
}[] = [
  {
    value: 'incubation',
    title: 'Modo Incubação',
    badge: 'Recomendado',
    description:
      'Os chunks ficam no acervo sem sobrecarregar sua fila de hoje até que você decida ativá-los.',
  },
  {
    value: 'active',
    title: 'Ativar Imediatamente',
    description:
      'Aloca 30% da sua cota matinal a este contexto a partir de amanhã.',
  },
]

export function clampGoal(value: number) {
  return Math.min(MAX_GOAL, Math.max(MIN_GOAL, Math.round(value)))
}
