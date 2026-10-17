export interface Language {
  accent: Accent
  code: string
  flag: string
  id: string
  name: string
  totalChunks: number
}
export interface Accent {
  description: string
  flag: string
  id: string
  name: string
}

export interface UserContext {
  createdAt: string
  currentLevel: string
  dailyGoalChunks: number
  difficultyNotes: string | null
  goalLevel: string
  id: string
  interests: string[]
  isActive: boolean
  language: Language
  learningGoals: string | null
  name: string
  professionArea: string[]

  updatedAt: string | null
}
