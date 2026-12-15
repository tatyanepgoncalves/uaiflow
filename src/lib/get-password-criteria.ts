// Valida se tem carateres especiais
const hasSpecialCharacterPattern = /[^A-Za-z0-9]/u
// Valida se tem letras maiúsculas
const hasUpperCasePattern = /[A-Z]/u
// Valida se tem números
const hasNumberPattern = /\d/u

export function getPasswordCriteria(password: string) {
  return {
    hasMinLength: password.length >= 8,
    hasNumber: hasNumberPattern.test(password),
    hasSpecialChar: hasSpecialCharacterPattern.test(password),
    hasUpperCase: hasUpperCasePattern.test(password),
  }
}
