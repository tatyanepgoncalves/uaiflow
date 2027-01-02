'use client'
import type { ChangeEvent } from 'react'
import type { LanguageItem } from '@/services/languages-service'
import LanguageListItem from './language-list-item'

interface LanguageListProps {
  code?: string
  label?: string
  languages: LanguageItem[]
  name?: string
  onChange: (value: string) => void
  onDeleted: (deleteSlug: string) => void
  value: string
}

export default function LanguageList({
  languages,
  label = 'Idiomas',
  name = 'idiomas',
  onChange,
  onDeleted,
  value,
}: LanguageListProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }

  return (
    <div aria-label={label} className="flex flex-wrap gap-3" role="radiogroup">
      {languages.map((language, index) => (
        <LanguageListItem
          index={index}
          isChecked={value === language.code}
          key={language.id}
          language={language}
          name={name}
          onChange={handleChange}
          onDeleted={onDeleted}
        />
      ))}
    </div>
  )
}
