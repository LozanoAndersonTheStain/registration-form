import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '../'

export const validateDocument = (
  file: File | null,
  fieldName: string = 'Documento',
): string | null => {
  if (!file) return `Debes subir una copia de tu ${fieldName}`

  if (!ALLOWED_FILE_TYPES.includes(file.type))
    return `Solo se permiten archivos JPG, JPEG y PNG para ${fieldName}`

  if (file.size > MAX_FILE_SIZE)
    return `El tamaño máximo del archivo debe ser de 5MB para ${fieldName}`

  return null
}
