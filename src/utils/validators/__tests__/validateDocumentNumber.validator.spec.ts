import { describe, it, expect } from 'vitest'
import { validateDocumentNumber } from '../validateDocumentNumber.validator'

describe('validateDocumentNumber', () => {
  describe('campo vacío', () => {
    it('devuelve error cuando el número está vacío', () => {
      expect(validateDocumentNumber('cc', '')).toBe('El número de documento es requerido')
    })
  })

  describe('Cédula de Ciudadanía (cc)', () => {
    it('devuelve error cuando tiene menos de 7 dígitos', () => {
      expect(validateDocumentNumber('cc', '123456')).toBe(
        'La cédula de ciudadanía debe tener entre 7 y 10 dígitos',
      )
    })

    it('acepta 7 dígitos', () => {
      expect(validateDocumentNumber('cc', '1234567')).toBeNull()
    })

    it('acepta 8 dígitos', () => {
      expect(validateDocumentNumber('cc', '12345678')).toBeNull()
    })

    it('acepta 9 dígitos', () => {
      expect(validateDocumentNumber('cc', '123456789')).toBeNull()
    })

    it('acepta 10 dígitos', () => {
      expect(validateDocumentNumber('cc', '1234567890')).toBeNull()
    })

    it('devuelve error cuando tiene más de 10 dígitos', () => {
      expect(validateDocumentNumber('cc', '12345678901')).toBe(
        'La cédula de ciudadanía debe tener entre 7 y 10 dígitos',
      )
    })

    it('devuelve error cuando contiene letras', () => {
      expect(validateDocumentNumber('cc', '123ABC789')).toBe(
        'La cédula de ciudadanía debe tener entre 7 y 10 dígitos',
      )
    })

    it('devuelve error cuando contiene caracteres especiales', () => {
      expect(validateDocumentNumber('cc', '1234567-')).toBe(
        'La cédula de ciudadanía debe tener entre 7 y 10 dígitos',
      )
    })
  })

  describe('Cédula de Extranjería (ce)', () => {
    it('devuelve error cuando tiene menos de 7 caracteres', () => {
      expect(validateDocumentNumber('ce', 'ABC123')).toBe(
        'La cédula de extranjería debe tener entre 7 y 15 caracteres alfanuméricos',
      )
    })

    it('acepta 7 caracteres alfanuméricos', () => {
      expect(validateDocumentNumber('ce', 'AB12345')).toBeNull()
      expect(validateDocumentNumber('ce', '1234567')).toBeNull()
    })

    it('acepta 15 caracteres alfanuméricos', () => {
      expect(validateDocumentNumber('ce', 'ABC123456789XYZ')).toBeNull()
    })

    it('devuelve error cuando tiene más de 15 caracteres', () => {
      expect(validateDocumentNumber('ce', 'ABC123456789XYZW')).toBe(
        'La cédula de extranjería debe tener entre 7 y 15 caracteres alfanuméricos',
      )
    })

    it('acepta solo letras', () => {
      expect(validateDocumentNumber('ce', 'ABCDEFG')).toBeNull()
    })

    it('acepta solo números', () => {
      expect(validateDocumentNumber('ce', '12345678901')).toBeNull()
    })

    it('acepta mezcla de letras y números', () => {
      expect(validateDocumentNumber('ce', 'AB123CD456')).toBeNull()
    })

    it('devuelve error cuando contiene caracteres especiales', () => {
      expect(validateDocumentNumber('ce', 'AB123-CD456')).toBe(
        'La cédula de extranjería debe tener entre 7 y 15 caracteres alfanuméricos',
      )
    })

    it('devuelve error cuando contiene espacios', () => {
      expect(validateDocumentNumber('ce', 'AB 123 CD')).toBe(
        'La cédula de extranjería debe tener entre 7 y 15 caracteres alfanuméricos',
      )
    })

    it('acepta letras mayúsculas y minúsculas', () => {
      expect(validateDocumentNumber('ce', 'AbC1234')).toBeNull()
      expect(validateDocumentNumber('ce', 'abc1234')).toBeNull()
    })
  })

  describe('Pasaporte (pp)', () => {
    it('devuelve error cuando tiene menos de 6 caracteres', () => {
      expect(validateDocumentNumber('pp', 'AB123')).toBe(
        'El pasaporte debe tener entre 6 y 9 caracteres alfanuméricos',
      )
    })

    it('acepta 6 caracteres alfanuméricos', () => {
      expect(validateDocumentNumber('pp', 'AB1234')).toBeNull()
    })

    it('acepta 9 caracteres alfanuméricos', () => {
      expect(validateDocumentNumber('pp', 'AB1234567')).toBeNull()
    })

    it('devuelve error cuando tiene más de 9 caracteres', () => {
      expect(validateDocumentNumber('pp', 'AB12345678')).toBe(
        'El pasaporte debe tener entre 6 y 9 caracteres alfanuméricos',
      )
    })

    it('acepta solo letras', () => {
      expect(validateDocumentNumber('pp', 'ABCDEF')).toBeNull()
    })

    it('acepta solo números', () => {
      expect(validateDocumentNumber('pp', '123456')).toBeNull()
    })

    it('acepta mezcla de letras y números', () => {
      expect(validateDocumentNumber('pp', 'AB123456')).toBeNull()
    })

    it('devuelve error cuando contiene caracteres especiales', () => {
      expect(validateDocumentNumber('pp', 'AB123-45')).toBe(
        'El pasaporte debe tener entre 6 y 9 caracteres alfanuméricos',
      )
    })

    it('acepta letras mayúsculas y minúsculas', () => {
      expect(validateDocumentNumber('pp', 'AbC123')).toBeNull()
      expect(validateDocumentNumber('pp', 'abc123')).toBeNull()
    })
  })

  describe('tipo de documento inválido', () => {
    it('devuelve error cuando el tipo no es válido', () => {
      expect(validateDocumentNumber('ti', '12345678')).toBe('Tipo de documento no válido')
    })

    it('devuelve error para tipo vacío', () => {
      expect(validateDocumentNumber('', '12345678')).toBe('Tipo de documento no válido')
    })
  })

  describe('casos de uso reales', () => {
    it('acepta cédula colombiana típica', () => {
      expect(validateDocumentNumber('cc', '80123456')).toBeNull()
      expect(validateDocumentNumber('cc', '1020304050')).toBeNull()
    })

    it('acepta pasaportes comunes', () => {
      expect(validateDocumentNumber('pp', 'AA123456')).toBeNull()
      expect(validateDocumentNumber('pp', 'N1234567')).toBeNull()
    })

    it('acepta cédula de extranjería común', () => {
      expect(validateDocumentNumber('ce', 'AB1234567')).toBeNull()
    })
  })
})
