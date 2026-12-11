'use client'

import type { ChangeEvent } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { FormError } from './form-error'
import type { MediaType, SourceType } from './types'
import { CHAPTER_MEDIA_TYPES, MEDIA_TYPES } from './types'

interface SourceFieldsProps {
  chapter: string
  disabled: boolean
  episode: string
  errors: Record<string, string>
  mediaTitle: string
  mediaType: MediaType | ''
  onChapterChange: (event: ChangeEvent<HTMLInputElement>) => void
  onEpisodeChange: (event: ChangeEvent<HTMLInputElement>) => void
  onMediaTitleChange: (event: ChangeEvent<HTMLInputElement>) => void
  onMediaTypeChange: (value: string | null) => void
  onSeasonChange: (event: ChangeEvent<HTMLInputElement>) => void
  onTranscriptChange: (event: ChangeEvent<HTMLTextAreaElement>) => void
  onUrlChange: (event: ChangeEvent<HTMLInputElement>) => void
  season: string
  sourceType: SourceType
  transcript: string
  url: string
}

export function SourceFields({
  chapter,
  disabled,
  errors,
  episode,
  mediaTitle,
  mediaType,
  onChapterChange,
  onEpisodeChange,
  onMediaTitleChange,
  onMediaTypeChange,
  onSeasonChange,
  onTranscriptChange,
  onUrlChange,
  season,
  sourceType,
  transcript,
  url,
}: SourceFieldsProps) {
  return (
    <>
      {sourceType === 'TRANSCRIPT' ? (
        <div className="space-y-2">
          <Label htmlFor="extract-transcript">Transcrição ou trecho</Label>
          <Textarea
            aria-invalid={Boolean(errors['source.transcript'])}
            className="min-h-32"
            disabled={disabled}
            id="extract-transcript"
            maxLength={30_000}
            onChange={onTranscriptChange}
            placeholder="Cole uma transcrição ou trecho do conteúdo."
            value={transcript}
          />
          <FormError message={errors['source.transcript']} />
        </div>
      ) : null}

      {sourceType === 'LINK' ? (
        <div className="space-y-2">
          <Label htmlFor="extract-url">Link público</Label>
          <Input
            aria-invalid={Boolean(errors['source.url'])}
            disabled={disabled}
            id="extract-url"
            onChange={onUrlChange}
            placeholder="https://..."
            type="url"
            value={url}
          />
          <FormError message={errors['source.url']} />
        </div>
      ) : null}

      {sourceType === 'TRANSCRIPT' || sourceType === 'LINK' ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="extract-media-title">Título da mídia</Label>
            <Input
              disabled={disabled}
              id="extract-media-title"
              maxLength={200}
              onChange={onMediaTitleChange}
              placeholder="Opcional"
              value={mediaTitle}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="extract-media-type">Tipo de mídia</Label>
            <Select
              disabled={disabled}
              onValueChange={onMediaTypeChange}
              value={mediaType || null}
            >
              <SelectTrigger className="max-w-none" id="extract-media-type">
                <SelectValue placeholder="Opcional" />
              </SelectTrigger>
              <SelectContent>
                {MEDIA_TYPES.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      ) : null}

      {sourceType === 'LINK' ? (
        <div className="space-y-2">
          <Label htmlFor="extract-link-chapter">Capítulo</Label>
          <Input
            aria-invalid={Boolean(errors['source.chapter'])}
            disabled={disabled}
            id="extract-link-chapter"
            maxLength={200}
            onChange={onChapterChange}
            placeholder="Opcional"
            value={chapter}
          />
          <FormError message={errors['source.chapter']} />
        </div>
      ) : null}

      {sourceType === 'CHAPTER' ? (
        <>
          <div className="space-y-2">
            <Label htmlFor="extract-chapter-title">
              Título da série ou novela
            </Label>
            <Input
              aria-invalid={Boolean(errors['source.mediaTitle'])}
              disabled={disabled}
              id="extract-chapter-title"
              maxLength={200}
              onChange={onMediaTitleChange}
              value={mediaTitle}
            />
            <FormError message={errors['source.mediaTitle']} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="extract-chapter-media-type">Tipo de mídia</Label>
              <Select
                disabled={disabled}
                onValueChange={onMediaTypeChange}
                value={mediaType || 'SERIES'}
              >
                <SelectTrigger
                  className="max-w-none"
                  id="extract-chapter-media-type"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CHAPTER_MEDIA_TYPES.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="extract-chapter-name">Capítulo</Label>
              <Input
                aria-invalid={Boolean(errors['source.chapter'])}
                disabled={disabled}
                id="extract-chapter-name"
                maxLength={200}
                onChange={onChapterChange}
                value={chapter}
              />
              <FormError message={errors['source.chapter']} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="extract-season">Temporada</Label>
              <Input
                aria-invalid={Boolean(errors['source.season'])}
                disabled={disabled}
                id="extract-season"
                min={1}
                onChange={onSeasonChange}
                placeholder="Opcional"
                step={1}
                type="number"
                value={season}
              />
              <FormError message={errors['source.season']} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="extract-episode">Episódio</Label>
              <Input
                aria-invalid={Boolean(errors['source.episode'])}
                disabled={disabled}
                id="extract-episode"
                min={1}
                onChange={onEpisodeChange}
                placeholder="Opcional"
                step={1}
                type="number"
                value={episode}
              />
              <FormError message={errors['source.episode']} />
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}
