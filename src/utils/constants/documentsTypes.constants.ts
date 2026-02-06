export const DOCUMENT_TYPES = [
  { value: '', label: 'Seleccionar...' },
  { value: 'cc', label: 'Cédula de Ciudadanía' },
  { value: 'ce', label: 'Cédula de Extranjería' },
  { value: 'pp', label: 'Pasaporte' },
]

export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB for file
export const MAX_TOTAL_SIZE = 10 * 1024 * 1024; // 10MB total size (both files)
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/jpg', 'image/png']
