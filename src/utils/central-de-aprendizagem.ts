export const QUEUE_KEY = 'pending_chunks_slugs'
export const CLOUD_PATH = '/central-de-aprendizado'
export const CHUNK_PATH = '/central-de-aprendizagem'


export function readQueue(): string[] {
  try {
    const raw = sessionStorage.getItem(QUEUE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as string[]) : []
  } catch {
    return []
  }
}

export function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}
