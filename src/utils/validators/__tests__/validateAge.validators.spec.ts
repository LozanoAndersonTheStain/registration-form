import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { validateAge } from '../validateAge.validators'

describe('validateAge', () => {
  beforeEach(() => {
    // Fijar la fecha actual a 2026-02-06
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-02-06'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('validación de fecha vacía', () => {
    it('devuelve error cuando la fecha está vacía', () => {
      expect(validateAge('')).toBe('La fecha de nacimiento es requerida')
    })
  })

  describe('validación de fecha futura', () => {
    it('devuelve error cuando la fecha es en el futuro', () => {
      const futureDate = '2027-01-01'
      expect(validateAge(futureDate)).toBe('La fecha de nacimiento no puede ser en el futuro')
    })

    it('devuelve error cuando la fecha es mañana', () => {
      const tomorrow = '2026-02-07'
      expect(validateAge(tomorrow)).toBe('La fecha de nacimiento no puede ser en el futuro')
    })
  })

  describe('validación de edad mínima (18 años)', () => {
    it('devuelve error cuando tiene 17 años', () => {
      // 17 años atrás desde 2026-02-06
      const date17YearsAgo = '2009-02-07'
      expect(validateAge(date17YearsAgo)).toBe('Debes tener al menos 18 años para registrarte')
    })

    it('acepta cuando tiene exactamente 18 años', () => {
      // 18 años atrás desde 2026-02-06
      const date18YearsAgo = '2008-02-06'
      expect(validateAge(date18YearsAgo)).toBeNull()
    })

    it('acepta cuando tiene más de 18 años', () => {
      const date25YearsAgo = '2001-01-01'
      expect(validateAge(date25YearsAgo)).toBeNull()
    })
  })

  describe('casos de borde con meses', () => {
    it('maneja correctamente cuando no ha cumplido años este año', () => {
      // Nacido el 7 de febrero, hoy es 6 de febrero
      const birthDate = '2008-02-07'
      expect(validateAge(birthDate)).toBe('Debes tener al menos 18 años para registrarte')
    })

    it('acepta cuando cumple años hoy', () => {
      const birthDate = '2008-02-06'
      expect(validateAge(birthDate)).toBeNull()
    })

    it('acepta cuando ya cumplió años este año', () => {
      const birthDate = '2008-01-01'
      expect(validateAge(birthDate)).toBeNull()
    })
  })

  describe('edad mínima personalizada', () => {
    it('valida edad mínima de 21 años', () => {
      const date20YearsAgo = '2006-02-06'
      expect(validateAge(date20YearsAgo, 21)).toBe('Debes tener al menos 21 años para registrarte')
    })

    it('acepta cuando cumple la edad mínima personalizada', () => {
      const date21YearsAgo = '2005-02-06'
      expect(validateAge(date21YearsAgo, 21)).toBeNull()
    })

    it('valida edad mínima de 16 años', () => {
      const date15YearsAgo = '2011-02-06'
      expect(validateAge(date15YearsAgo, 16)).toBe('Debes tener al menos 16 años para registrarte')
    })
  })

  describe('formatos de fecha', () => {
    it('acepta fecha en formato ISO', () => {
      const validDate = '2000-01-01'
      expect(validateAge(validDate)).toBeNull()
    })

    it('maneja correctamente fechas con diferentes formatos válidos', () => {
      const validDate = '1990-12-25'
      expect(validateAge(validDate)).toBeNull()
    })
  })
})
