import { describe, it, expect } from 'vitest'
import { formatDate } from '../formatDate.helper'

describe('formatDate', () => {
  describe('formato básico', () => {
    it('formatea fecha en formato ISO correctamente', () => {
      expect(formatDate('2024-01-15')).toBe('15/01/2024')
    })

    it('formatea fecha del primer día del mes', () => {
      expect(formatDate('2024-03-01')).toBe('01/03/2024')
    })

    it('formatea fecha del último día del mes', () => {
      expect(formatDate('2024-01-31')).toBe('31/01/2024')
    })
  })

  describe('meses diferentes', () => {
    it('formatea correctamente enero', () => {
      expect(formatDate('2024-01-15')).toBe('15/01/2024')
    })

    it('formatea correctamente febrero', () => {
      expect(formatDate('2024-02-20')).toBe('20/02/2024')
    })

    it('formatea correctamente diciembre', () => {
      expect(formatDate('2024-12-25')).toBe('25/12/2024')
    })
  })

  describe('padding de ceros', () => {
    it('agrega cero a días de un dígito', () => {
      expect(formatDate('2024-06-05')).toBe('05/06/2024')
      expect(formatDate('2024-06-09')).toBe('09/06/2024')
    })

    it('agrega cero a meses de un dígito', () => {
      expect(formatDate('2024-01-15')).toBe('15/01/2024')
      expect(formatDate('2024-09-15')).toBe('15/09/2024')
    })

    it('no agrega ceros cuando no es necesario', () => {
      expect(formatDate('2024-10-25')).toBe('25/10/2024')
      expect(formatDate('2024-12-31')).toBe('31/12/2024')
    })
  })

  describe('años diferentes', () => {
    it('formatea correctamente año 2000', () => {
      expect(formatDate('2000-01-01')).toBe('01/01/2000')
    })

    it('formatea correctamente año 2020', () => {
      expect(formatDate('2020-06-15')).toBe('15/06/2020')
    })

    it('formatea correctamente año 2026', () => {
      expect(formatDate('2026-12-31')).toBe('31/12/2026')
    })
  })

  describe('casos de borde', () => {
    it('formatea 29 de febrero en año bisiesto', () => {
      expect(formatDate('2024-02-29')).toBe('29/02/2024')
    })

    it('formatea primer día del año', () => {
      expect(formatDate('2024-01-01')).toBe('01/01/2024')
    })

    it('formatea último día del año', () => {
      expect(formatDate('2024-12-31')).toBe('31/12/2024')
    })
  })

  describe('casos de uso reales', () => {
    it('formatea fecha de nacimiento típica', () => {
      expect(formatDate('1990-05-20')).toBe('20/05/1990')
    })

    it('formatea fecha actual (2026)', () => {
      expect(formatDate('2026-02-06')).toBe('06/02/2026')
    })

    it('formatea fecha de registro', () => {
      expect(formatDate('2025-11-15')).toBe('15/11/2025')
    })
  })

  describe('formatos de entrada alternativos', () => {
    it('maneja fecha con hora', () => {
      expect(formatDate('2024-06-15T14:30:00')).toBe('15/06/2024')
    })

    it('maneja fecha con timezone', () => {
      expect(formatDate('2024-06-15T14:30:00Z')).toBe('15/06/2024')
    })

    it('maneja fecha con milisegundos', () => {
      expect(formatDate('2024-06-15T14:30:00.123Z')).toBe('15/06/2024')
    })
  })
})
