import { POSTAL_CODE_REGEX } from '..'

export const validatePostalCode = (code: string): string | null => {
  if (!code) return 'El código postal es requerido.'

  if (!POSTAL_CODE_REGEX.test(code)) return 'El código postal debe tener entre 4 y 10 dígitos'

  return null
}
