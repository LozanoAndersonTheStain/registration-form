import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { calculateAge } from '../calculateAge.helper'

describe('calculateAge', () => {
  beforeEach(() => {
    // Fijar la fecha actual a 2026-02-06
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-02-06'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('cálculo básico de edad', () => {
    it('calcula correctamente la edad para una persona de 25 años', () => {
      const birthDate = new Date('2001-02-06')
      expect(calculateAge(birthDate)).toBe(25)
    })

    it('calcula correctamente la edad para una persona de 18 años', () => {
      const birthDate = new Date('2008-02-06')
      expect(calculateAge(birthDate)).toBe(18)
    })

    it('calcula correctamente la edad para una persona de 50 años', () => {
      const birthDate = new Date('1976-02-06')
      expect(calculateAge(birthDate)).toBe(50)
    })
  })

  describe('casos con meses diferentes', () => {
    it('resta un año cuando aún no ha cumplido años este año', () => {
      // Nacido el 7 de febrero, hoy es 6 de febrero
      const birthDate = new Date('2001-02-07')
      expect(calculateAge(birthDate)).toBe(24) // No ha cumplido 25 aún
    })

    it('calcula correctamente cuando cumple años hoy', () => {
      const birthDate = new Date('2001-02-06')
      expect(calculateAge(birthDate)).toBe(25)
    })

    it('calcula correctamente cuando ya cumplió años este año', () => {
      const birthDate = new Date('2001-01-15')
      expect(calculateAge(birthDate)).toBe(25)
    })

    it('resta un año cuando el mes de nacimiento es posterior al actual', () => {
      const birthDate = new Date('2001-12-25') // Nacido en diciembre, ahora es febrero
      expect(calculateAge(birthDate)).toBe(24)
    })
  })

  describe('casos con días diferentes en el mismo mes', () => {
    it('resta un año cuando el día aún no ha llegado', () => {
      // Nacido el 15 de febrero, hoy es 6 de febrero
      const birthDate = new Date('2001-02-15')
      expect(calculateAge(birthDate)).toBe(24)
    })

    it('calcula correctamente cuando el día ya pasó', () => {
      // Nacido el 1 de febrero, hoy es 6 de febrero
      const birthDate = new Date('2001-02-01')
      expect(calculateAge(birthDate)).toBe(25)
    })
  })

  describe('casos de borde', () => {
    it('calcula edad 0 para bebé nacido este año', () => {
      const birthDate = new Date('2026-01-01')
      expect(calculateAge(birthDate)).toBe(0)
    })

    it('calcula edad 0 para bebé nacido hoy', () => {
      const birthDate = new Date('2026-02-06')
      expect(calculateAge(birthDate)).toBe(0)
    })

    it('calcula correctamente para persona muy mayor (100 años)', () => {
      const birthDate = new Date('1926-02-06')
      expect(calculateAge(birthDate)).toBe(100)
    })
  })

  describe('formatos de fecha diferentes', () => {
    it('acepta fecha como objeto Date', () => {
      const birthDate = new Date(2000, 0, 1) // 1 enero 2000
      expect(calculateAge(birthDate)).toBe(26)
    })

    it('acepta fecha creada desde string ISO', () => {
      const birthDate = new Date('2000-06-15')
      expect(calculateAge(birthDate)).toBe(25) // No ha llegado junio aún
    })
  })

  describe('años bisiestos', () => {
    it('calcula correctamente para personas nacidas el 29 de febrero', () => {
      vi.setSystemTime(new Date('2026-03-01')) // Después del 29 de febrero
      const birthDate = new Date('2000-02-29') // Año bisiesto
      expect(calculateAge(birthDate)).toBe(26)
    })

    it('maneja correctamente cumpleaños en año bisiesto cuando no es bisiesto', () => {
      vi.setSystemTime(new Date('2026-02-28'))
      const birthDate = new Date('2000-02-29')
      expect(calculateAge(birthDate)).toBe(25) // Aún no ha "cumplido"
    })
  })
})
