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

export interface UserContextAccent {
  description: string | null
  flag?: string | null
  id: string
  name: string
}

export interface UserContextLanguage {
  accent: UserContextAccent | null
  code: string
  flag: string | null
  id: string
  name: string
  totalChunks: number
  totalChunksToReview: number
  totalSentences: number
}

export interface UserContextObjective {
  description: string
  id: string
  status: string
  type: string
}

export interface UserContext {
  createdAt: string
  currentLevel: string
  dailyGoalChunks: number
  description: string
  goalLevel: string
  id: string
  interests: string[] | null
  isActive: boolean
  language: UserContextLanguage
  // "objectivies" (sic): o nome vem assim do backend.
  objectivies: UserContextObjective[]
  professionArea: string | string[]
  slug: string
  title: string
  updatedAt: string | null
}

export interface GetUserContextsResponse {
  contexts: UserContext[]
  message: string
}
