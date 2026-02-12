import { describe, it, expect } from 'vitest'
import { validatePassword } from '../validatePassword.validator'

describe('validatePassword', () => {
  describe('contraseña vacía', () => {
    it('devuelve error cuando la contraseña está vacía', () => {
      expect(validatePassword('')).toBe('La contraseña es requerida')
    })
  })

  describe('longitud de contraseña', () => {
    it('devuelve error cuando tiene menos de 8 caracteres', () => {
      expect(validatePassword('Pass1!')).toBe('La contraseña debe tener al menos 8 caracteres')
    })

    it('acepta contraseña con exactamente 8 caracteres válidos', () => {
      expect(validatePassword('Pass123!')).toBeNull()
    })

    it('acepta contraseña larga válida', () => {
      expect(validatePassword('VeryLongPassword123!')).toBeNull()
    })
  })

  describe('requisito de mayúsculas', () => {
    it('devuelve error cuando no tiene mayúsculas', () => {
      expect(validatePassword('password123!')).toBe(
        'La contraseña debe contener al menos una letra mayúscula',
      )
    })

    it('acepta contraseña con una mayúscula', () => {
      expect(validatePassword('Password123!')).toBeNull()
    })

    it('acepta contraseña con múltiples mayúsculas', () => {
      expect(validatePassword('PASSword123!')).toBeNull()
    })
  })

  describe('requisito de minúsculas', () => {
    it('devuelve error cuando no tiene minúsculas', () => {
      expect(validatePassword('PASSWORD123!')).toBe(
        'La contraseña debe contener al menos una letra minúscula',
      )
    })

    it('acepta contraseña con una minúscula', () => {
      expect(validatePassword('PASSWORd123!')).toBeNull()
    })
  })

  describe('requisito de números', () => {
    it('devuelve error cuando no tiene números', () => {
      expect(validatePassword('Password!')).toBe('La contraseña debe contener al menos un número')
    })

    it('acepta contraseña con un número', () => {
      expect(validatePassword('Password1!')).toBeNull()
    })

    it('acepta contraseña con múltiples números', () => {
      expect(validatePassword('Password123!')).toBeNull()
    })
  })

  describe('requisito de caracteres especiales', () => {
    it('devuelve error cuando no tiene caracteres especiales', () => {
      expect(validatePassword('Password123')).toBe(
        'La contraseña debe contener al menos un carácter especial',
      )
    })

    it('acepta contraseña con !', () => {
      expect(validatePassword('Password123!')).toBeNull()
    })

    it('acepta contraseña con @', () => {
      expect(validatePassword('Password123@')).toBeNull()
    })

    it('acepta contraseña con #', () => {
      expect(validatePassword('Password123#')).toBeNull()
    })

    it('acepta contraseña con $', () => {
      expect(validatePassword('Password123$')).toBeNull()
    })

    it('acepta contraseña con múltiples caracteres especiales', () => {
      expect(validatePassword('Pass@word#123!')).toBeNull()
    })
  })

  describe('casos combinados', () => {
    it('rechaza contraseña solo con letras', () => {
      const result = validatePassword('PasswordOnly')
      expect(result).not.toBeNull()
    })

    it('rechaza contraseña solo con números', () => {
      const result = validatePassword('12345678')
      expect(result).not.toBeNull()
    })

    it('acepta contraseña con todos los requisitos', () => {
      expect(validatePassword('MyP@ssw0rd')).toBeNull()
      expect(validatePassword('S3cur3P@ss!')).toBeNull()
      expect(validatePassword('T3st!ng123')).toBeNull()
    })
  })
})
