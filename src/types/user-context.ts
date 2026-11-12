import type { Language } from './types'

export interface UserContext {
  createdAt: string
  currentLevel: string
  dailyGoalChunks: number
  description: string
  goalLevel: string
  id: string
  interests: string[]
  isActive: boolean
  language: Language
  name: string
  professionArea: string[]
  slug: string
  title: string
  totalChunks: number
  totalSentence: number
  updatedAt: string | null
}

export interface UserContextResponse {
  contexts: UserContext[]
}
