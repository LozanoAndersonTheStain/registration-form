import { describe, it, expect } from 'vitest'
import { validateDocument } from '../validateDocument.validator'

describe('validateDocument', () => {
  // Helper para crear archivos de prueba
  const createMockFile = (name: string, size: number, type: string): File => {
    const blob = new Blob(['x'.repeat(size)], { type })
    return new File([blob], name, { type })
  }

  describe('archivo nulo o vacío', () => {
    it('devuelve error cuando el archivo es null', () => {
      expect(validateDocument(null, 'Frente del documento')).toBe(
        'Debes subir una copia de tu Frente del documento',
      )
    })

    it('usa el nombre de campo por defecto', () => {
      expect(validateDocument(null)).toBe('Debes subir una copia de tu Documento')
    })
  })

  describe('tipo de archivo', () => {
    it('acepta archivo JPG', () => {
      const file = createMockFile('document.jpg', 1024, 'image/jpeg')
      expect(validateDocument(file)).toBeNull()
    })

    it('acepta archivo JPEG', () => {
      const file = createMockFile('document.jpeg', 1024, 'image/jpg')
      expect(validateDocument(file)).toBeNull()
    })

    it('acepta archivo PNG', () => {
      const file = createMockFile('document.png', 1024, 'image/png')
      expect(validateDocument(file)).toBeNull()
    })

    it('rechaza archivo PDF', () => {
      const file = createMockFile('document.pdf', 1024, 'application/pdf')
      expect(validateDocument(file, 'Documento')).toBe(
        'Solo se permiten archivos JPG, JPEG y PNG para Documento',
      )
    })

    it('rechaza archivo Word', () => {
      const file = createMockFile(
        'document.docx',
        1024,
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      )
      expect(validateDocument(file, 'Documento')).toBe(
        'Solo se permiten archivos JPG, JPEG y PNG para Documento',
      )
    })

    it('rechaza archivo de texto', () => {
      const file = createMockFile('document.txt', 1024, 'text/plain')
      expect(validateDocument(file, 'Documento')).toBe(
        'Solo se permiten archivos JPG, JPEG y PNG para Documento',
      )
    })

    it('rechaza archivo GIF', () => {
      const file = createMockFile('document.gif', 1024, 'image/gif')
      expect(validateDocument(file, 'Documento')).toBe(
        'Solo se permiten archivos JPG, JPEG y PNG para Documento',
      )
    })
  })

  describe('tamaño de archivo', () => {
    const MAX_SIZE = 5 * 1024 * 1024 // 5MB

    it('acepta archivo de 1MB', () => {
      const file = createMockFile('document.jpg', 1 * 1024 * 1024, 'image/jpeg')
      expect(validateDocument(file)).toBeNull()
    })

    it('acepta archivo de exactamente 5MB', () => {
      const file = createMockFile('document.jpg', MAX_SIZE, 'image/jpeg')
      expect(validateDocument(file)).toBeNull()
    })

    it('rechaza archivo de más de 5MB', () => {
      const file = createMockFile('document.jpg', MAX_SIZE + 1, 'image/jpeg')
      expect(validateDocument(file, 'Documento')).toBe(
        'El tamaño máximo del archivo debe ser de 5MB para Documento',
      )
    })

    it('rechaza archivo de 10MB', () => {
      const file = createMockFile('document.jpg', 10 * 1024 * 1024, 'image/jpeg')
      expect(validateDocument(file, 'Documento')).toBe(
        'El tamaño máximo del archivo debe ser de 5MB para Documento',
      )
    })

    it('acepta archivo muy pequeño', () => {
      const file = createMockFile('document.jpg', 1024, 'image/jpeg') // 1KB
      expect(validateDocument(file)).toBeNull()
    })
  })

  describe('mensajes personalizados por campo', () => {
    it('usa mensaje personalizado para frente del documento', () => {
      expect(validateDocument(null, 'Frente del documento')).toBe(
        'Debes subir una copia de tu Frente del documento',
      )
    })

    it('usa mensaje personalizado para reverso del documento', () => {
      expect(validateDocument(null, 'Reverso del documento')).toBe(
        'Debes subir una copia de tu Reverso del documento',
      )
    })
  })

  describe('casos de uso reales', () => {
    it('acepta foto de cédula en JPG de 2MB', () => {
      const file = createMockFile('cedula_frente.jpg', 2 * 1024 * 1024, 'image/jpeg')
      expect(validateDocument(file, 'Frente del documento')).toBeNull()
    })

    it('acepta foto de pasaporte en PNG de 3MB', () => {
      const file = createMockFile('pasaporte.png', 3 * 1024 * 1024, 'image/png')
      expect(validateDocument(file, 'Documento')).toBeNull()
    })

    it('rechaza escaneo PDF de cédula', () => {
      const file = createMockFile('cedula.pdf', 1 * 1024 * 1024, 'application/pdf')
      expect(validateDocument(file, 'Frente del documento')).toBe(
        'Solo se permiten archivos JPG, JPEG y PNG para Frente del documento',
      )
    })
  })
})
