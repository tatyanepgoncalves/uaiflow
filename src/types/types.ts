import { Chunks } from "./chunks"

export interface Language {
  accent: Accent
  code: string
  id: string
  name: string
  totalChunks: number
  totalSentences: number
}

export interface Accent {
  description: string[]
  flag: string
  id: string
  name: string
  slug: string
}
