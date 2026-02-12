import { describe, it, expect } from 'vitest'
import { validatePasswordMatch } from '../validatePasswordMatch.validator'

describe('validatePasswordMatch', () => {
  describe('confirmación vacía', () => {
    it('devuelve error cuando la confirmación está vacía', () => {
      expect(validatePasswordMatch('Password123!', '')).toBe(
        'La confirmación de la contraseña es requerida',
      )
    })
  })

  describe('contraseñas que coinciden', () => {
    it('acepta cuando las contraseñas son idénticas', () => {
      expect(validatePasswordMatch('Password123!', 'Password123!')).toBeNull()
    })

    it('acepta contraseñas largas que coinciden', () => {
      const password = 'MyVeryLongPassword123!@#'
      expect(validatePasswordMatch(password, password)).toBeNull()
    })

    it('acepta contraseñas cortas que coinciden', () => {
      expect(validatePasswordMatch('Pass1!', 'Pass1!')).toBeNull()
    })
  })

  describe('contraseñas que no coinciden', () => {
    it('devuelve error cuando las contraseñas son diferentes', () => {
      expect(validatePasswordMatch('Password123!', 'Password456!')).toBe(
        'Las contraseñas no coinciden',
      )
    })

    it('devuelve error cuando difieren en mayúsculas/minúsculas', () => {
      expect(validatePasswordMatch('Password123!', 'password123!')).toBe(
        'Las contraseñas no coinciden',
      )
    })

    it('devuelve error cuando difieren en un solo carácter', () => {
      expect(validatePasswordMatch('Password123!', 'Password123')).toBe(
        'Las contraseñas no coinciden',
      )
    })

    it('devuelve error cuando difieren en espacios', () => {
      expect(validatePasswordMatch('Password123!', 'Password123! ')).toBe(
        'Las contraseñas no coinciden',
      )
    })
  })

  describe('casos especiales', () => {
    it('acepta contraseñas vacías que coinciden', () => {
      // Aunque la validación devuelve error por estar vacía,
      // si ambas están vacías, el error es solo por requerida
      expect(validatePasswordMatch('', '')).toBe('La confirmación de la contraseña es requerida')
    })

    it('distingue entre mayúsculas y minúsculas', () => {
      expect(validatePasswordMatch('ABC', 'abc')).toBe('Las contraseñas no coinciden')
    })

    it('es sensible a espacios en blanco', () => {
      expect(validatePasswordMatch(' Password123!', 'Password123!')).toBe(
        'Las contraseñas no coinciden',
      )
      expect(validatePasswordMatch('Password123!', ' Password123!')).toBe(
        'Las contraseñas no coinciden',
      )
    })
  })

  describe('casos de uso reales', () => {
    it('maneja contraseñas típicas correctamente', () => {
      expect(validatePasswordMatch('MyPassword123!', 'MyPassword123!')).toBeNull()
      expect(validatePasswordMatch('SecureP@ss1', 'SecureP@ss1')).toBeNull()
    })

    it('detecta errores de tipeo comunes', () => {
      expect(validatePasswordMatch('Password123!', 'Passw0rd123!')).toBe(
        'Las contraseñas no coinciden',
      )
    })
  })
})
