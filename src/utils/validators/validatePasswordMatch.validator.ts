export const validatePasswordMatch = (password: string, confirmPassword: string): string | null => {
  if (!confirmPassword) return 'La confirmación de la contraseña es requerida'

  if (password !== confirmPassword) return 'Las contraseñas no coinciden'

  return null
}
