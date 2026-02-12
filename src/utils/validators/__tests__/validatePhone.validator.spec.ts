import { describe, it, expect } from 'vitest'
import { validatePhone } from '../validatePhone.validator'

describe('validatePhone', () => {
  describe('campo vacío', () => {
    it('devuelve error cuando el teléfono está vacío', () => {
      expect(validatePhone('')).toBe('El teléfono es requerido.')
    })
  })

  describe('formato de número', () => {
    it('devuelve error cuando contiene letras', () => {
      expect(validatePhone('123abc4567')).toBe('El teléfono solo debe contener números.')
    })

    it('devuelve error cuando contiene caracteres especiales', () => {
      expect(validatePhone('1234567@90')).toBe('El teléfono solo debe contener números.')
    })

    it('acepta números con espacios', () => {
      expect(validatePhone('123 456 7890')).toBeNull()
    })

    it('acepta números con guiones', () => {
      expect(validatePhone('123-456-7890')).toBeNull()
    })

    it('acepta números con paréntesis', () => {
      expect(validatePhone('(123) 456-7890')).toBeNull()
    })

    it('acepta números con combinación de separadores', () => {
      expect(validatePhone('(123) 456 7890')).toBeNull()
      expect(validatePhone('123-456 7890')).toBeNull()
    })
  })

  describe('longitud del número', () => {
    it('devuelve error cuando tiene menos de 10 dígitos', () => {
      expect(validatePhone('123456789')).toBe('El teléfono debe tener exactamente 10 dígitos.')
      expect(validatePhone('12345')).toBe('El teléfono debe tener exactamente 10 dígitos.')
    })

    it('devuelve error cuando tiene más de 10 dígitos', () => {
      expect(validatePhone('12345678901')).toBe('El teléfono debe tener exactamente 10 dígitos.')
      expect(validatePhone('123456789012345')).toBe(
        'El teléfono debe tener exactamente 10 dígitos.',
      )
    })

    it('acepta exactamente 10 dígitos', () => {
      expect(validatePhone('1234567890')).toBeNull()
    })

    it('acepta 10 dígitos con formato', () => {
      expect(validatePhone('(123) 456-7890')).toBeNull()
      expect(validatePhone('123 456 7890')).toBeNull()
      expect(validatePhone('123-456-7890')).toBeNull()
    })
  })

  describe('casos de uso reales', () => {
    it('acepta formato colombiano típico', () => {
      expect(validatePhone('3001234567')).toBeNull()
      expect(validatePhone('300 123 4567')).toBeNull()
      expect(validatePhone('300-123-4567')).toBeNull()
    })

    it('acepta formato con paréntesis', () => {
      expect(validatePhone('(300) 1234567')).toBeNull()
    })

    it('rechaza números incompletos', () => {
      expect(validatePhone('300123456')).toBe('El teléfono debe tener exactamente 10 dígitos.')
    })
  })
})
