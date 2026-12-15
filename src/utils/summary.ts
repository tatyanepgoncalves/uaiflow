export const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const
export type CefrLevel = (typeof CEFR_ORDER)[number]

export function getSummary(currentIndex: number, goalIndex: number): string {
  if (currentIndex < 0 || goalIndex < 0) {
    return 'Nível não reconhecido neste contexto.'
  }

  const remaining = goalIndex - currentIndex

  if (remaining > 0) {
    return `Faltam ${remaining} ${remaining === 1 ? 'nível' : 'níveis'} para alcançar ${CEFR_ORDER[goalIndex]}.`
  }

  if (remaining < 0) {
    return 'A meta está abaixo do nível atual. Vale ajustar o objetivo.'
  }

  return 'Meta alcançada! Pronto para mirar no próximo patamar?'
}
