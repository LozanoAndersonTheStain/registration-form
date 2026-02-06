export const validateDocumentNumber = (type: string, number: string): string | null => {
  if (!number) return 'El número de documento es requerido'

  // Validaciones específicas por tipo de documento
  switch (type) {
    case 'cc':
      if (!/^\d{7,10}$/.test(number))
        return 'La cédula de ciudadanía debe tener entre 7 y 10 dígitos'
      break
    case 'ce':
      if (!/^[A-Za-z0-9]{7,15}$/.test(number))
        return 'La cédula de extranjería debe tener entre 7 y 15 caracteres alfanuméricos'
      break
    case 'pp':
      if (!/^[A-Za-z0-9]{6,9}$/.test(number))
        return 'El pasaporte debe tener entre 6 y 9 caracteres alfanuméricos'
      break
    default:
      return 'Tipo de documento no válido'
  }

  return null
}
