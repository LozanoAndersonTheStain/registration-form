import { describe, it, expect } from 'vitest'
import { validateTotalDocumentSize } from '../validateTotalDocumentSize.validator'

describe('validateTotalDocumentSize', () => {
  // Helper para crear archivos de prueba
  const createMockFile = (name: string, size: number, type: string = 'image/jpeg'): File => {
    const blob = new Blob(['x'.repeat(size)], { type })
    return new File([blob], name, { type })
  }

  const MB = 1024 * 1024

  describe('archivos nulos', () => {
    it('devuelve null cuando el frente es null', () => {
      const back = createMockFile('back.jpg', 1 * MB)
      expect(validateTotalDocumentSize(null, back)).toBeNull()
    })

    it('devuelve null cuando el reverso es null', () => {
      const front = createMockFile('front.jpg', 1 * MB)
      expect(validateTotalDocumentSize(front, null)).toBeNull()
    })

    it('devuelve null cuando ambos son null', () => {
      expect(validateTotalDocumentSize(null, null)).toBeNull()
    })
  })

  describe('tamaño total válido', () => {
    it('acepta cuando la suma es menor a 10MB', () => {
      const front = createMockFile('front.jpg', 3 * MB)
      const back = createMockFile('back.jpg', 3 * MB)
      expect(validateTotalDocumentSize(front, back)).toBeNull()
    })

    it('acepta cuando la suma es exactamente 10MB', () => {
      const front = createMockFile('front.jpg', 5 * MB)
      const back = createMockFile('back.jpg', 5 * MB)
      expect(validateTotalDocumentSize(front, back)).toBeNull()
    })

    it('acepta archivos muy pequeños', () => {
      const front = createMockFile('front.jpg', 100 * 1024) // 100KB
      const back = createMockFile('back.jpg', 100 * 1024) // 100KB
      expect(validateTotalDocumentSize(front, back)).toBeNull()
    })

    it('acepta un archivo grande y uno pequeño', () => {
      const front = createMockFile('front.jpg', 4.5 * MB)
      const back = createMockFile('back.jpg', 500 * 1024) // 500KB
      expect(validateTotalDocumentSize(front, back)).toBeNull()
    })
  })

  describe('tamaño total excedido', () => {
    it('rechaza cuando la suma excede 10MB', () => {
      const front = createMockFile('front.jpg', 6 * MB)
      const back = createMockFile('back.jpg', 5 * MB)
      expect(validateTotalDocumentSize(front, back)).toBe(
        'El tamaño total de ambos archivos no debe superar los 10 MB',
      )
    })

    it('rechaza dos archivos de 5.1MB cada uno', () => {
      const front = createMockFile('front.jpg', 5.1 * MB)
      const back = createMockFile('back.jpg', 5.1 * MB)
      expect(validateTotalDocumentSize(front, back)).toBe(
        'El tamaño total de ambos archivos no debe superar los 10 MB',
      )
    })

    it('rechaza cuando un archivo es muy grande', () => {
      const front = createMockFile('front.jpg', 1 * MB)
      const back = createMockFile('back.jpg', 10 * MB)
      expect(validateTotalDocumentSize(front, back)).toBe(
        'El tamaño total de ambos archivos no debe superar los 10 MB',
      )
    })
  })

  describe('tamaño máximo personalizado', () => {
    it('acepta tamaño máximo personalizado de 8MB', () => {
      const front = createMockFile('front.jpg', 4 * MB)
      const back = createMockFile('back.jpg', 4 * MB)
      expect(validateTotalDocumentSize(front, back, 8 * MB)).toBeNull()
    })

    it('rechaza cuando excede el tamaño máximo personalizado', () => {
      const front = createMockFile('front.jpg', 4 * MB)
      const back = createMockFile('back.jpg', 5 * MB)
      expect(validateTotalDocumentSize(front, back, 8 * MB)).toBe(
        'El tamaño total de ambos archivos no debe superar los 8 MB',
      )
    })

    it('usa límite personalizado de 15MB', () => {
      const front = createMockFile('front.jpg', 7 * MB)
      const back = createMockFile('back.jpg', 7 * MB)
      expect(validateTotalDocumentSize(front, back, 15 * MB)).toBeNull()
    })
  })

  describe('casos de uso reales', () => {
    it('acepta frente de 3MB y reverso de 2MB', () => {
      const front = createMockFile('cedula_frente.jpg', 3 * MB)
      const back = createMockFile('cedula_reverso.jpg', 2 * MB)
      expect(validateTotalDocumentSize(front, back)).toBeNull()
    })

    it('acepta ambos archivos de 4.5MB', () => {
      const front = createMockFile('cedula_frente.jpg', 4.5 * MB)
      const back = createMockFile('cedula_reverso.jpg', 4.5 * MB)
      expect(validateTotalDocumentSize(front, back)).toBeNull()
    })

    it('rechaza frente de 5MB y reverso de 6MB', () => {
      const front = createMockFile('pasaporte_frente.jpg', 5 * MB)
      const back = createMockFile('pasaporte_reverso.jpg', 6 * MB)
      expect(validateTotalDocumentSize(front, back)).toBe(
        'El tamaño total de ambos archivos no debe superar los 10 MB',
      )
    })
  })

  describe('casos de borde', () => {
    it('maneja correctamente el límite exacto', () => {
      const front = createMockFile('front.jpg', 5 * MB)
      const back = createMockFile('back.jpg', 5 * MB)
      expect(validateTotalDocumentSize(front, back, 10 * MB)).toBeNull()
    })

    it('rechaza cuando excede por 1 byte', () => {
      const front = createMockFile('front.jpg', 5 * MB)
      const back = createMockFile('back.jpg', 5 * MB + 1)
      expect(validateTotalDocumentSize(front, back, 10 * MB)).toBe(
        'El tamaño total de ambos archivos no debe superar los 10 MB',
      )
    })
  })
})
