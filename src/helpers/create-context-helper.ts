import { TABS } from '@/types/contexto'
import type { CEFRLevel } from '@/types/uaiFlow'

export type ContextStepValue =
  | 'contexto'
  | 'cenario'
  | 'idioma-nivel'
  | 'cefr'
  | 'ritmo'

export const DRAFT_STORAGE_KEY = 'uaiflow:context-wizard-draft:v1'
export const DRAFT_TTL_MS = 24 * 60 * 60 * 1000 // 24 horas

export interface ContextWizardDraft {
  activationMode: 'incubation' | 'active'
  activeTab: string
  currentCefr: CEFRLevel
  customHobbies: string[]
  customTopics: string[]
  dailyGoalChunks: number
  description: string
  favoriteHobbies: string[]
  favoriteTopics: string[]
  savedAt: number
  selectedAccent: string
  selectedLanguageCode: string
  targetCefr: CEFRLevel
  title: string
}

export interface DraftSetters {
  setActivationMode: (mode: 'incubation' | 'active') => void
  setActiveTab: (tab: string) => void
  setCefrCurrentLevel: (level: CEFRLevel) => void
  setCefrTargetLevel: (level: CEFRLevel) => void
  setCurrentLevel: (level: CEFRLevel) => void
  setCustomHobbies: (items: string[]) => void
  setCustomTopics: (items: string[]) => void
  setDailyGoalChunks: (goal: number) => void
  setDescription: (value: string) => void
  setFavoriteHobbies: (items: string[]) => void
  setFavoriteTopics: (items: string[]) => void
  setSelectedAccent: (accent: string) => void
  setSelectedLanguageCode: (code: string) => void
  setTitle: (value: string) => void
}

export function readValidDraft(): ContextWizardDraft | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY)
    if (!raw) {
      return null
    }

    const draft = JSON.parse(raw) as ContextWizardDraft
    const isExpired =
      !draft.savedAt || Date.now() - draft.savedAt > DRAFT_TTL_MS

    if (isExpired) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY)
      return null
    }

    return draft
  } catch {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY)
    return null
  }
}

export function writeDraft(snapshot: ContextWizardDraft): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // ignora falha de escrita no storage
  }
}

export function restoreDraftArrays(
  draft: ContextWizardDraft,
  setters: DraftSetters
) {
  if (Array.isArray(draft.customTopics)) {
    setters.setCustomTopics(draft.customTopics)
  }
  if (Array.isArray(draft.favoriteTopics)) {
    setters.setFavoriteTopics(draft.favoriteTopics)
  }
  if (Array.isArray(draft.customHobbies)) {
    setters.setCustomHobbies(draft.customHobbies)
  }
  if (Array.isArray(draft.favoriteHobbies)) {
    setters.setFavoriteHobbies(draft.favoriteHobbies)
  }
}

export function applyDraft(
  draft: ContextWizardDraft,
  setters: DraftSetters
): void {
  if (typeof draft.title === 'string') {
    setters.setTitle(draft.title)
  }
  if (typeof draft.description === 'string') {
    setters.setDescription(draft.description)
  }
  if (
    draft.activationMode === 'incubation' ||
    draft.activationMode === 'active'
  ) {
    setters.setActivationMode(draft.activationMode)
  }
  if (
    typeof draft.dailyGoalChunks === 'number' &&
    draft.dailyGoalChunks >= 1 &&
    draft.dailyGoalChunks <= 100
  ) {
    setters.setDailyGoalChunks(draft.dailyGoalChunks)
  }
  setters.setCefrCurrentLevel(draft.currentCefr)
  setters.setCurrentLevel(draft.currentCefr)
  setters.setCefrTargetLevel(draft.targetCefr)
  if (draft.selectedLanguageCode) {
    setters.setSelectedLanguageCode(draft.selectedLanguageCode)
  }
  if (draft.selectedAccent) {
    setters.setSelectedAccent(draft.selectedAccent)
  }

  restoreDraftArrays(draft, setters)

  if (draft.activeTab && TABS.some((tab) => tab.value === draft.activeTab)) {
    setters.setActiveTab(draft.activeTab)
  }
}
