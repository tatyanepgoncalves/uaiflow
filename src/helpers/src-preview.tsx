export type SrsRating = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY'

export type SrsChunkType =
  | 'COLLOCATION'
  | 'IDIOM'
  | 'PHRASAL VERB'
  | 'FIXED PHRASE'
  | 'CHUNK'

export type SrsCefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export interface SrsProgressSnapshot {
  accuracy?: number | null
  cefrLevel?: SrsCefrLevel | string | null
  chunkType?: SrsChunkType | string | null
  easeFactor?: number | null
  intervalDays?: number | null
  nextReviewAt?: Date | string | null
  repetitions?: number | null
  sameDayRepeatCount?: number | null
  sentenceScore?: number | null // 0..10
  stability?: number | null
}

export interface RatingPreviewItem {
  days: number | null
  isCompletedToday: boolean
  label: string
  minutes: number | null
  rating: SrsRating
}

export const MAX_SAME_DAY_REPEATS = 2

const MIN_EASE = 1.3
const EASY_BONUS = 1.3
const HARD_MULTIPLIER = 1.2
const INITIAL_NEW_EASY_DAYS = 3

const CHUNK_TYPE_FACTOR: Record<string, number> = {
  'PHRASAL VERB': 0.85,
  IDIOM: 0.85,
  'FIXED PHRASE': 1,
  COLLOCATION: 1,
  CHUNK: 1.05,
}

const CEFR_FACTOR: Record<string, number> = {
  A1: 0.9,
  A2: 0.9,
  B1: 1,
  B2: 1,
  C1: 1.1,
  C2: 1.1,
}

function getContextMultiplier(progress?: SrsProgressSnapshot | null): number {
  const typeFactor = progress?.chunkType
    ? (CHUNK_TYPE_FACTOR[progress.chunkType] ?? 1)
    : 1
  const cefrFactor = progress?.cefrLevel
    ? (CEFR_FACTOR[progress.cefrLevel] ?? 1)
    : 1

  const rawScore = progress?.sentenceScore
  if (typeof rawScore === 'number' && !Number.isNaN(rawScore)) {
    const clampedScore = Math.max(0, Math.min(10, rawScore))
    const scoreFactor = 0.8 + (clampedScore / 10) * 0.4 // 0.8x a 1.2x
    return typeFactor * cefrFactor * scoreFactor
  }

  return typeFactor * cefrFactor
}

function formatPreviewLabel(
  minutes: number | null,
  days: number | null
): string {
  if (minutes !== null) {
    return `< ${minutes} min`
  }
  if (days !== null) {
    return days === 1 ? '1 dia' : `${days} dias`
  }
  return ''
}

function createRatingPreview(
  rating: SrsRating,
  days: number | null,
  minutes: number | null,
  isCompletedToday: boolean
): RatingPreviewItem {
  return {
    days,
    isCompletedToday,
    label: formatPreviewLabel(minutes, days),
    minutes,
    rating,
  }
}

function calculateDynamicEasyDays({
  baseDays,
  easeFactor,
  stability,
  accuracy,
  contextMultiplier,
  minDays = 2,
  maxDays,
}: {
  baseDays: number
  easeFactor: number
  stability: number
  accuracy: number
  contextMultiplier: number
  minDays?: number
  maxDays?: number
}) {
  const masteryFactor = stability * 0.6 + accuracy * 0.4
  const easeRatio = Math.max(0.85, easeFactor / 2.5)
  const dynamicMultiplier =
    EASY_BONUS * (0.75 + masteryFactor * 0.45) * easeRatio * contextMultiplier

  const calculated = Math.round(baseDays * dynamicMultiplier)
  const withFloor = Math.max(minDays, calculated)

  return maxDays === undefined ? withFloor : Math.min(maxDays, withFloor)
}

function computeNewRatingPreview(
  rating: SrsRating,
  easeFactor: number,
  stability: number,
  accuracy: number,
  contextMultiplier: number
): RatingPreviewItem {
  if (rating === 'HARD') {
    const hardMinutes = Math.max(
      3,
      Math.round(6 / Math.max(0.7, contextMultiplier))
    )
    return createRatingPreview(rating, null, hardMinutes, false)
  }

  if (rating === 'GOOD') {
    const goodMinutes = Math.max(
      5,
      Math.round(10 / Math.max(0.7, contextMultiplier))
    )
    return createRatingPreview(rating, null, goodMinutes, false)
  }

  const nextEase = Math.max(MIN_EASE, easeFactor + 0.15)
  const easyDays = calculateDynamicEasyDays({
    accuracy,
    baseDays: INITIAL_NEW_EASY_DAYS,
    contextMultiplier,
    easeFactor: nextEase,
    maxDays: 5,
    minDays: 2,
    stability,
  })

  return createRatingPreview(rating, easyDays, null, true)
}

function computeFirstReviewRatingPreview(
  rating: SrsRating,
  intervalDays: number,
  easeFactor: number,
  stability: number,
  accuracy: number,
  contextMultiplier: number
): RatingPreviewItem {
  if (rating === 'HARD') {
    const hardDays = Math.max(1, Math.round(1 * contextMultiplier))
    return createRatingPreview(rating, hardDays, null, true)
  }

  if (rating === 'EASY') {
    const nextEase = Math.max(MIN_EASE, easeFactor + 0.15)
    const baseStepDays = Math.max(3, intervalDays)
    const easyDays = calculateDynamicEasyDays({
      accuracy,
      baseDays: baseStepDays,
      contextMultiplier,
      easeFactor: nextEase,
      minDays: 4,
      stability,
    })

    return createRatingPreview(rating, easyDays, null, true)
  }

  const goodDays = Math.max(1, Math.round(2 * contextMultiplier))
  return createRatingPreview(rating, goodDays, null, true)
}

function computeMatureRatingPreview(
  rating: SrsRating,
  intervalDays: number,
  easeFactor: number,
  stability: number,
  accuracy: number,
  contextMultiplier: number
): RatingPreviewItem {
  const baseGoodInterval = Math.max(
    1,
    Math.round(Math.max(1, intervalDays) * easeFactor * contextMultiplier)
  )

  if (rating === 'HARD') {
    const hardDays = Math.max(
      1,
      Math.round(
        Math.max(1, intervalDays) * HARD_MULTIPLIER * contextMultiplier
      )
    )
    return createRatingPreview(rating, hardDays, null, true)
  }

  if (rating === 'EASY') {
    const nextEase = Math.max(MIN_EASE, easeFactor + 0.15)
    const easyDays = calculateDynamicEasyDays({
      accuracy,
      baseDays: baseGoodInterval,
      contextMultiplier,
      easeFactor: nextEase,
      minDays: baseGoodInterval + 1,
      stability,
    })

    return createRatingPreview(rating, easyDays, null, true)
  }

  return createRatingPreview(rating, baseGoodInterval, null, true)
}

export function computeSingleRatingPreview(
  rating: SrsRating,
  progress: SrsProgressSnapshot | null | undefined,
  now: Date
): RatingPreviewItem {
  const isNew = !progress
  const repetitions = progress?.repetitions ?? 0
  const intervalDays = progress?.intervalDays ?? 0
  const easeFactor = progress?.easeFactor ?? 2.5
  const stability = progress?.stability ?? 0.5
  const accuracy = progress?.accuracy ?? 0.8
  const sameDayRepeatCount = progress?.sameDayRepeatCount ?? 0
  const contextMultiplier = getContextMultiplier(progress)

  if (rating === 'AGAIN') {
    if (sameDayRepeatCount < MAX_SAME_DAY_REPEATS) {
      const remaining = MAX_SAME_DAY_REPEATS - sameDayRepeatCount
      return {
        days: null,
        isCompletedToday: false,
        label: `Hoje (${remaining}/${MAX_SAME_DAY_REPEATS})`,
        minutes: 1,
        rating,
      }
    }

    return {
      days: 1,
      isCompletedToday: true,
      label: '1 dia',
      minutes: null,
      rating,
    }
  }

  const nextReviewAtDate = progress?.nextReviewAt
    ? new Date(progress.nextReviewAt)
    : null
  const isDue =
    isNew ||
    !nextReviewAtDate ||
    Number.isNaN(nextReviewAtDate.getTime()) ||
    nextReviewAtDate <= now

  if (!isDue) {
    const currentDays = Math.max(0, intervalDays)
    return {
      days: currentDays > 0 ? currentDays : null,
      isCompletedToday: true,
      label:
        currentDays > 0 ? formatPreviewLabel(null, currentDays) : 'No prazo',
      minutes: null,
      rating,
    }
  }

  if (repetitions === 0) {
    return computeNewRatingPreview(
      rating,
      easeFactor,
      stability,
      accuracy,
      contextMultiplier
    )
  }

  if (repetitions === 1) {
    return computeFirstReviewRatingPreview(
      rating,
      intervalDays,
      easeFactor,
      stability,
      accuracy,
      contextMultiplier
    )
  }

  return computeMatureRatingPreview(
    rating,
    intervalDays,
    easeFactor,
    stability,
    accuracy,
    contextMultiplier
  )
}

export function calculateRatingPreviews(
  progress: SrsProgressSnapshot | null | undefined,
  now: Date = new Date()
): Record<SrsRating, RatingPreviewItem> {
  return {
    AGAIN: computeSingleRatingPreview('AGAIN', progress, now),
    EASY: computeSingleRatingPreview('EASY', progress, now),
    GOOD: computeSingleRatingPreview('GOOD', progress, now),
    HARD: computeSingleRatingPreview('HARD', progress, now),
  }
}
