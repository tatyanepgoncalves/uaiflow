import type { Language } from './types'

export interface UserContext {
  createdAt: string
  currentLevel: string
  dailyGoalChunks: number
  description: string
  difficultyNotes: string[]
  goalLevel: string
  id: string
  interests: string[]
  isActive: boolean
  language: Language
  learningGoals: string[]
  name: string
  professionArea: string[]
  title: string
  totalChunks: number
  totalSentence: number
  updatedAt: string | null
}

export interface UserContextResponse {
  contexts: UserContext[]
}
