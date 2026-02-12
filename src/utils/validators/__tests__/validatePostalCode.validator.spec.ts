import { describe, it, expect } from 'vitest'
import { validatePostalCode } from '../validatePostalCode.validator'

describe('validatePostalCode', () => {
  describe('campo vacío', () => {
    it('devuelve error cuando el código postal está vacío', () => {
      expect(validatePostalCode('')).toBe('El código postal es requerido.')
    })
  })

  describe('longitud del código', () => {
    it('devuelve error cuando tiene menos de 4 dígitos', () => {
      expect(validatePostalCode('123')).toBe('El código postal debe tener entre 4 y 10 dígitos')
    })

    it('acepta código con 4 dígitos', () => {
      expect(validatePostalCode('1234')).toBeNull()
    })

    it('acepta código con 5 dígitos', () => {
      expect(validatePostalCode('12345')).toBeNull()
    })

    it('acepta código con 6 dígitos', () => {
      expect(validatePostalCode('123456')).toBeNull()
    })

    it('acepta código con 10 dígitos', () => {
      expect(validatePostalCode('1234567890')).toBeNull()
    })

    it('devuelve error cuando tiene más de 10 dígitos', () => {
      expect(validatePostalCode('12345678901')).toBe(
        'El código postal debe tener entre 4 y 10 dígitos',
      )
    })
  })

  describe('formato del código', () => {
    it('devuelve error cuando contiene letras', () => {
      expect(validatePostalCode('12A45')).toBe('El código postal debe tener entre 4 y 10 dígitos')
    })

    it('devuelve error cuando contiene caracteres especiales', () => {
      expect(validatePostalCode('12-345')).toBe('El código postal debe tener entre 4 y 10 dígitos')
      expect(validatePostalCode('12 345')).toBe('El código postal debe tener entre 4 y 10 dígitos')
    })

    it('acepta solo números', () => {
      expect(validatePostalCode('11001')).toBeNull()
      expect(validatePostalCode('050001')).toBeNull()
    })
  })

  describe('casos de uso reales', () => {
    it('acepta código postal colombiano típico (5 dígitos)', () => {
      expect(validatePostalCode('11001')).toBeNull() // Bogotá
      expect(validatePostalCode('05001')).toBeNull() // Medellín
      expect(validatePostalCode('76001')).toBeNull() // Cali
    })

    it('acepta código postal con 6 dígitos', () => {
      expect(validatePostalCode('110111')).toBeNull()
    })

    it('acepta código postal corto (4 dígitos)', () => {
      expect(validatePostalCode('1000')).toBeNull()
    })
  })
})
