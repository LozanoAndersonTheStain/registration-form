import { POSTAL_CODE_REGEX } from '../'

export const validatePhone = (phone: string): string | null => {
  if (!phone) return 'El teléfono es requerido.'

  if (!POSTAL_CODE_REGEX.test(phone)) return 'El formato del teléfono es inválido.'

  return null
}
