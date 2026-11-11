// Helper seguro para verificar se é um objeto válido
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
