import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { getMaxDate } from '../getMaxDate.helper'

describe('getMaxDate', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  describe('cálculo de fecha máxima', () => {
    it('retorna fecha de hace 18 años desde hoy', () => {
      vi.setSystemTime(new Date('2026-02-06'))
      const result = getMaxDate()
      expect(result).toBe('2008-02-06')
    })

    it('calcula correctamente en enero', () => {
      vi.setSystemTime(new Date('2026-01-15'))
      const result = getMaxDate()
      expect(result).toBe('2008-01-15')
    })

    it('calcula correctamente en diciembre', () => {
      vi.setSystemTime(new Date('2026-12-25'))
      const result = getMaxDate()
      expect(result).toBe('2008-12-25')
    })
  })

  describe('formato de salida', () => {
    it('retorna fecha en formato ISO (YYYY-MM-DD)', () => {
      vi.setSystemTime(new Date('2026-02-06'))
      const result = getMaxDate()
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    })

    it('incluye padding de ceros para mes', () => {
      vi.setSystemTime(new Date('2026-03-15'))
      const result = getMaxDate()
      expect(result).toBe('2008-03-15')
    })

    it('incluye padding de ceros para día', () => {
      vi.setSystemTime(new Date('2026-06-05'))
      const result = getMaxDate()
      expect(result).toBe('2008-06-05')
    })
  })

  describe('años bisiestos', () => {
    it('maneja correctamente año bisiesto actual', () => {
      vi.setSystemTime(new Date('2024-02-29'))
      const result = getMaxDate()
      expect(result).toBe('2006-02-28') // 2006 no es bisiesto
    })

    it('maneja correctamente cuando el año hace 18 años es bisiesto', () => {
      vi.setSystemTime(new Date('2042-03-01'))
      const result = getMaxDate()
      expect(result).toBe('2024-03-01')
    })
  })

  describe('casos de borde', () => {
    it('maneja correctamente el primer día del año', () => {
      vi.setSystemTime(new Date('2026-01-01'))
      const result = getMaxDate()
      expect(result).toBe('2008-01-01')
    })

    it('maneja correctamente el último día del año', () => {
      vi.setSystemTime(new Date('2026-12-31'))
      const result = getMaxDate()
      expect(result).toBe('2008-12-31')
    })

    it('maneja correctamente meses con 31 días', () => {
      vi.setSystemTime(new Date('2026-01-31'))
      const result = getMaxDate()
      expect(result).toBe('2008-01-31')
    })

    it('maneja correctamente meses con 30 días', () => {
      vi.setSystemTime(new Date('2026-04-30'))
      const result = getMaxDate()
      expect(result).toBe('2008-04-30')
    })
  })

  describe('consistencia temporal', () => {
    it('retorna diferentes fechas en diferentes momentos', () => {
      vi.setSystemTime(new Date('2026-01-01'))
      const result1 = getMaxDate()

      vi.setSystemTime(new Date('2027-01-01'))
      const result2 = getMaxDate()

      expect(result1).not.toBe(result2)
      expect(result1).toBe('2008-01-01')
      expect(result2).toBe('2009-01-01')
    })
  })

  describe('casos de uso reales', () => {
    it('genera fecha máxima para input de fecha de nacimiento', () => {
      vi.setSystemTime(new Date('2026-02-06'))
      const maxDate = getMaxDate()

      // La fecha máxima debe ser válida para un input type="date"
      expect(maxDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)

      // Debe ser exactamente 18 años atrás
      const max = new Date(maxDate)
      const today = new Date('2026-02-06')
      const diff = today.getFullYear() - max.getFullYear()
      expect(diff).toBe(18)
    })

    it('se puede usar directamente en atributo max de input', () => {
      vi.setSystemTime(new Date('2026-02-06'))
      const maxDate = getMaxDate()

      // Verificar que el formato es compatible con HTML5 date input
      const dateInput = document.createElement('input')
      dateInput.type = 'date'
      dateInput.max = maxDate

      expect(dateInput.max).toBe(maxDate)
    })
  })

  describe('precisión de cálculo', () => {
    it('mantiene el mismo día del mes', () => {
      vi.setSystemTime(new Date('2026-06-15'))
      const result = getMaxDate()
      expect(result).toBe('2008-06-15')
    })

    it('mantiene el mismo mes', () => {
      vi.setSystemTime(new Date('2026-11-20'))
      const result = getMaxDate()
      const [_year, month] = result.split('-')
      expect(month).toBe('11')
    })
  })
})
