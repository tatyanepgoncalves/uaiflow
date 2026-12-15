export type SrsRating = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY'

export interface SrsProgressSnapshot {
  accuracy?: number | null
  easeFactor?: number | null
  intervalDays?: number | null
  nextReviewAt?: Date | string | null
  repetitions?: number | null
  stability?: number | null
}

export interface RatingPreviewItem {
  days: number | null
  isCompletedToday: boolean
  label: string
  minutes: number | null
  rating: SrsRating
}

const MIN_EASE = 1.3
const EASY_BONUS = 1.3
const HARD_MULTIPLIER = 1.2
const INITIAL_NEW_EASY_DAYS = 3

function calculateDynamicEasyDays({
  baseDays,
  easeFactor,
  stability,
  accuracy,
  minDays = 2,
  maxDays,
}: {
  baseDays: number
  easeFactor: number
  stability: number
  accuracy: number
  minDays?: number
  maxDays?: number
}) {
  const masteryFactor = stability * 0.6 + accuracy * 0.4
  const easeRatio = Math.max(0.85, easeFactor / 2.5)
  const dynamicMultiplier =
    EASY_BONUS * (0.75 + masteryFactor * 0.45) * easeRatio

  const calculated = Math.round(baseDays * dynamicMultiplier)
  const withFloor = Math.max(minDays, calculated)

  return maxDays === undefined ? withFloor : Math.min(maxDays, withFloor)
}

function formatPreviewLabel(
  minutes: number | null,
  days: number | null
): string {
  if (minutes !== null) {
    return `<${minutes}min(s)`
  }
  if (days !== null) {
    return `${days}dia(s)`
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

function computeNewRatingPreview(
  rating: SrsRating,
  easeFactor: number,
  stability: number,
  accuracy: number
): RatingPreviewItem {
  if (rating === 'HARD') {
    return createRatingPreview(rating, null, 6, false)
  }

  if (rating === 'GOOD') {
    return createRatingPreview(rating, null, 10, false)
  }

  const nextEase = Math.max(MIN_EASE, easeFactor + 0.15)
  const easyDays = calculateDynamicEasyDays({
    accuracy,
    baseDays: INITIAL_NEW_EASY_DAYS,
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
  accuracy: number
): RatingPreviewItem {
  if (rating === 'HARD') {
    return createRatingPreview(rating, 1, null, true)
  }

  if (rating === 'EASY') {
    const nextEase = Math.max(MIN_EASE, easeFactor + 0.15)
    const baseStepDays = Math.max(3, intervalDays)
    const easyDays = calculateDynamicEasyDays({
      accuracy,
      baseDays: baseStepDays,
      easeFactor: nextEase,
      minDays: 4,
      stability,
    })

    return createRatingPreview(rating, easyDays, null, true)
  }

  return createRatingPreview(rating, 1, null, true)
}

function computeMatureRatingPreview(
  rating: SrsRating,
  intervalDays: number,
  easeFactor: number,
  stability: number,
  accuracy: number
): RatingPreviewItem {
  const baseGoodInterval = Math.max(
    1,
    Math.round(Math.max(1, intervalDays) * easeFactor)
  )

  if (rating === 'HARD') {
    const hardDays = Math.max(
      1,
      Math.round(Math.max(1, intervalDays) * HARD_MULTIPLIER)
    )
    return createRatingPreview(rating, hardDays, null, true)
  }

  if (rating === 'EASY') {
    const nextEase = Math.max(MIN_EASE, easeFactor + 0.15)
    const easyDays = calculateDynamicEasyDays({
      accuracy,
      baseDays: baseGoodInterval,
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

  const nextReviewAtDate = progress?.nextReviewAt
    ? new Date(progress.nextReviewAt)
    : null
  const isDue =
    isNew ||
    !nextReviewAtDate ||
    Number.isNaN(nextReviewAtDate.getTime()) ||
    nextReviewAtDate <= now

  // Prática extra antes do vencimento em avaliação positiva não altera intervalo
  if (!isDue && rating !== 'AGAIN') {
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

  if (rating === 'AGAIN') {
    return createRatingPreview(rating, null, 1, false)
  }

  if (repetitions === 0) {
    return computeNewRatingPreview(rating, easeFactor, stability, accuracy)
  }

  if (repetitions === 1) {
    return computeFirstReviewRatingPreview(
      rating,
      intervalDays,
      easeFactor,
      stability,
      accuracy
    )
  }

  return computeMatureRatingPreview(
    rating,
    intervalDays,
    easeFactor,
    stability,
    accuracy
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
