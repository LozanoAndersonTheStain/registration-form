export const validatePhone = (phone: string): string | null => {
  if (!phone) return 'El teléfono es requerido.'

  // Remover espacios, guiones y paréntesis
  const cleanPhone = phone.replace(/[\s\-()]/g, '')

  // Verificar que solo contenga dígitos
  if (!/^\d+$/.test(cleanPhone)) {
    return 'El teléfono solo debe contener números.'
  }

  // Verificar que tenga exactamente 10 dígitos
  if (cleanPhone.length !== 10) {
    return 'El teléfono debe tener exactamente 10 dígitos.'
  }

  return null
}
