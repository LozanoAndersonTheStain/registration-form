import { EMAIL_REGEX } from '..'

export const validateEmail = (email: string): string | null => {
  if (!email) return 'El correo electrónico es requerido'

  if (!EMAIL_REGEX.test(email)) return 'El correo electrónico no es válido'

  return null
}
