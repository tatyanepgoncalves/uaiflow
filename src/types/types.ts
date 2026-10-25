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
  updatedAt: string | null
}
