import { formatBytes, MAX_FILE_SIZE } from '../'

export const validateDocuments = (
  front: File | null,
  back: File | null,
  maxTotalSize: number = MAX_FILE_SIZE * 2,
): string | null => {
  if (!front || !back) return 'Se requieren ambos lados del documento'

  const totalSize = front.size + back.size

  if (totalSize > maxTotalSize)
    return `El tamaño total de ambos archivos no debe superar los ${formatBytes(maxTotalSize)}`

  return null
}
