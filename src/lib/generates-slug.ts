export function generateCode(text: string): string {
  return text
    .normalize('NFD') // Decompõe caracteres acentuados
    .replace(/[\u0300-\u036f]/gu, '') // Remove acentos
    .toUpperCase()
    .trim()
    .replace(/[^A-Z0-9 -]/gu, '') // Remove caracteres especiais
    .replace(/\s+/gu, '-') // Substitui espaços por hífen
    .replace(/-+/gu, '-') // Remove hífens duplicados
}
export function generateSlug(text: string): string {
  return text
    .normalize('NFD') // Decompõe caracteres acentuados
    .replace(/[\u0300-\u036f]/gu, '') // Remove acentos
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9 -]/gu, '') // Remove caracteres especiais
    .replace(/\s+/gu, '-') // Substitui espaços por hífen
    .replace(/-+/gu, '-') // Remove hífens duplicados
}
