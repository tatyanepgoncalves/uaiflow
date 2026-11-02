import type { UserContext } from '@/types/user-context'

export function getUniqueLanguageChunks(contexts: UserContext[]) {
  const chunksByLanguage = new Map<string, number>()

  for (const context of contexts) {
    const languageId = context.language.id
    chunksByLanguage.set(
      languageId,
      Math.max(
        chunksByLanguage.get(languageId) ?? 0,
        context.language.totalChunks
      )
    )
  }

  return [...chunksByLanguage.values()].reduce(
    (total, chunks) => total + chunks,
    0
  )
}
