export const getFormattedDate = (dateStr: string) => {
  if (!dateStr) {
    return ''
  }

  // Divide "15/10/2026" em dia, mês e ano
  const [day, month, year] = dateStr.split('/')

  // Cria o objeto Date (Mês em JS é base 0, por isso month - 1)
  const date = new Date(Number(year), Number(month) - 1, Number(day))

  // Retorna ex: "outubro de 2026"
  return new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}
