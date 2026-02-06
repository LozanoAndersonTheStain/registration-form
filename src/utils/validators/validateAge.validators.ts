export const validateAge = (birthDate: string, minAge: number = 18): string | null => {
  if (!birthDate) return 'La fecha de nacimiento es requerida'

  const today = new Date()
  const birth = new Date(birthDate)

  if (birth > today) return 'La fecha de nacimiento no puede ser en el futuro'

  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--

  if (age < minAge) return `Debes tener al menos ${minAge} años para registrarte`

  return null
}
