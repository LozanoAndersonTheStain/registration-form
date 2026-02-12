import { NAME_REGEX } from '../'

export const validateName = (name: string, fieldName: string): string | null => {
  if (!name || !name.trim()) return `${fieldName} es requerido.`

  if (!NAME_REGEX.test(name)) {
    return `${fieldName} no es válido. Solo se permiten letras y espacios. (2-50 caracteres)`
  }

  return null
}
