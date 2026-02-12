import { describe, it, expect } from 'vitest'
import { validateRequired } from '../validateRequired.validator'

describe('validateRequired', () => {
  describe('valores vacíos', () => {
    it('devuelve error cuando el valor es null', () => {
      expect(validateRequired(null, 'El campo')).toBe('El campo es requerido')
    })

    it('devuelve error cuando el valor es undefined', () => {
      expect(validateRequired(undefined, 'El campo')).toBe('El campo es requerido')
    })

    it('devuelve error cuando el string está vacío', () => {
      expect(validateRequired('', 'El campo')).toBe('El campo es requerido')
    })

    it('devuelve error cuando el string solo tiene espacios', () => {
      expect(validateRequired('   ', 'El campo')).toBe('El campo es requerido')
    })

    it('devuelve error cuando el string solo tiene tabs', () => {
      expect(validateRequired('\t\t', 'El campo')).toBe('El campo es requerido')
    })

    it('devuelve error cuando el string solo tiene saltos de línea', () => {
      expect(validateRequired('\n\n', 'El campo')).toBe('El campo es requerido')
    })
  })

  describe('valores válidos', () => {
    it('acepta string con contenido', () => {
      expect(validateRequired('valor', 'El campo')).toBeNull()
    })

    it('acepta números', () => {
      expect(validateRequired(123, 'El campo')).toBeNull()
      expect(validateRequired(0, 'El campo')).toBeNull()
    })

    it('acepta booleanos true', () => {
      expect(validateRequired(true, 'El campo')).toBeNull()
    })

    it('acepta objetos', () => {
      expect(validateRequired({}, 'El campo')).toBeNull()
      expect(validateRequired({ key: 'value' }, 'El campo')).toBeNull()
    })

    it('acepta arrays', () => {
      expect(validateRequired([], 'El campo')).toBeNull()
      expect(validateRequired([1, 2, 3], 'El campo')).toBeNull()
    })

    it('acepta string con espacios pero con contenido', () => {
      expect(validateRequired('  texto  ', 'El campo')).toBeNull()
    })
  })

  describe('mensajes personalizados', () => {
    it('usa el nombre del campo en el mensaje de error', () => {
      expect(validateRequired('', 'El nombre')).toBe('El nombre es requerido')
      expect(validateRequired(null, 'El apellido')).toBe('El apellido es requerido')
      expect(validateRequired(undefined, 'El email')).toBe('El email es requerido')
    })
  })

  describe('casos especiales', () => {
    it('acepta el número 0 como válido', () => {
      expect(validateRequired(0, 'El campo')).toBeNull()
    })

    it('acepta false como válido', () => {
      // false es un valor válido, no está vacío
      expect(validateRequired(false, 'El campo')).toBeNull()
    })

    it('rechaza string con solo espacios en blanco', () => {
      expect(validateRequired('     ', 'El campo')).toBe('El campo es requerido')
    })
  })
})
