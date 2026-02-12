export const validateRequired = (value: unknown, fieldName: string): string | null => {
  // null y undefined son inválidos
  if (value === null || value === undefined) return `${fieldName} es requerido`

  // Strings vacíos o solo espacios son inválidos
  if (typeof value === 'string' && !value.trim()) return `${fieldName} es requerido`

  // 0 y false son valores válidos
  return null
}
