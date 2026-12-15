export const getFormattedDate = (dateStr: string) => {
  if (!dateStr?.trim()) {
    return ''
  }

  const date = /^\d{2}\/\d{2}\/\d{4}$/u.test(dateStr)
    ? (() => {
        const [day, month, year] = dateStr.split('/').map(Number)
        const parsedDate = new Date(year, month - 1, day)

        if (
          parsedDate.getFullYear() !== year ||
          parsedDate.getMonth() !== month - 1 ||
          parsedDate.getDate() !== day
        ) {
          return null
        }

        return parsedDate
      })()
    : new Date(dateStr)

  if (!date || Number.isNaN(date.getTime())) {
    return ''
  }

  // Retorna ex: "outubro de 2026"
  return new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

// Formata objetos Date ou strings ISO para DD/MM/AAAA
export const formatDate = (
  date: Date | string | null | undefined,
  includeTime = false
) => {
  if (!date) {
    return ''
  }

  let d: Date

  if (typeof date === 'string') {
    const normalized = date.includes('T') ? date : date.replace(' ', 'T')
    d = new Date(normalized)
  } else {
    d = date
  }

  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
  }

  if (includeTime) {
    options.hour = '2-digit'
    options.minute = '2-digit'
    options.hour12 = false
  }

  return new Intl.DateTimeFormat('pt-BR', options).format(d)
}

export const formatRelativeTime = (dateParam: Date | string) => {
  let date: Date

  if (typeof dateParam === 'string') {
    // Normaliza espaços de datas em formato SQL (ex: "2026-08-07 08:49:00")
    const normalized = dateParam.includes('T')
      ? dateParam
      : dateParam.replace(' ', 'T')
    date = new Date(normalized)
  } else {
    date = dateParam
  }

  // Diferença em milissegundos a partir do momento atual
  const diffInMs = Date.now() - date.getTime()
  const diffInMins = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMins / 60)

  // Menos de 1 minuto
  if (diffInMins < 1) {
    return 'Agora mesmo'
  }

  // 1 minuto
  if (diffInMins === 1) {
    return 'Há 1 min'
  }

  // Menos de 60 minutos
  if (diffInMins < 60) {
    return `Há ${diffInMins} mins`
  }

  // Menos de 24 horas
  if (diffInHours < 24) {
    return `Há ${diffInHours} ${diffInHours === 1 ? 'hora' : 'horas'}`
  }

  // Passou de 24 horas: retorna a data completa com horário (ex: 07/08/2026)
  return formatDate(date)
}

// Formata Formata objetos Date ou DD/MM/AAAA para strings ISO
export function parseReviewDate(value: unknown): Date | null {
  if (value === null || value === undefined || value === '') {
    return null
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }
  if (typeof value === 'string') {
    // dd/MM/yyyy [HH:mm]
    const br = value.match(
      /^(\d{2})\/(\d{2})\/(\d{4})(?:[ ,]+(\d{2}):(\d{2}))?/u
    )
    if (br) {
      const [, dd, mm, yyyy, hh = '0', min = '0'] = br
      return new Date(+yyyy, +mm - 1, +dd, +hh, +min)
    }
    const iso = new Date(value)
    return Number.isNaN(iso.getTime()) ? null : iso
  }
  return null
}
