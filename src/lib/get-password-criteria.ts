// Valida se tem carateres especiais
const hasSpecialCharacterPattern = /[^A-Za-z0-9]/
// Valida se tem letras maiúsculas
const hasUpperCasePattern = /[A-Z]/
// Valida se tem números
const hasNumberPattern = /\d/

export function getPasswordCriteria(password: string) {
  return {
    hasMinLength: password.length >= 8,
    hasNumber: hasNumberPattern.test(password),
    hasSpecialChar: hasSpecialCharacterPattern.test(password),
    hasUpperCase: hasUpperCasePattern.test(password),
  }
}
