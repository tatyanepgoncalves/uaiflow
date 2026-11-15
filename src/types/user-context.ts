import { Chunks } from './chunks'
import type { Accent, Language } from './types'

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

export interface UserContextDetail {
  createdAt: string
  currentLevel: string
  dailyGoalChunks: number
  description: string
  goalLevel: string
  id: string
  interests: string[]
  isActive: boolean
  language: LanguageContext
  name: string
  professionArea: string[]
  slug: string
  title: string
  totalChunks: number
  totalSentence: number
  updatedAt: string | null
}

export interface LanguageContext {
  accent: AccentContext
  code: string
  id: string
  name: string
  totalChunks: number
  totalSentences: number
}

export interface AccentContext {
  description: string[]
  flag: string
  id: string
  name: string
  slug: string
}

export interface UserContextResponse {
  contexts: UserContext[]
  message: string
}
