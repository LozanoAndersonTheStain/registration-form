import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '../'

export const validateDocument = (file: File | null): string | null => {
  if (!file) return 'Debes subir una copia de tu documento'

  if (!ALLOWED_FILE_TYPES.includes(file.type)) return 'Solo se permiten archivos JPG, JPEG y PNG'

  if (file.size > MAX_FILE_SIZE) return 'El tamaño máximo del archivo debe ser de 5MB'

  return null
}
