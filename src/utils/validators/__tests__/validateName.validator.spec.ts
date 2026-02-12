import { describe, it, expect } from 'vitest'
import { validateName } from '../validateName.validator'

describe('validateName', () => {
  describe('campo vacío', () => {
    it('devuelve error cuando el nombre está vacío', () => {
      expect(validateName('', 'El nombre')).toBe('El nombre es requerido.')
    })

    it('devuelve error personalizado para diferentes campos', () => {
      expect(validateName('', 'El apellido')).toBe('El apellido es requerido.')
    })
  })

  describe('longitud del nombre', () => {
    it('devuelve error cuando tiene solo 1 carácter', () => {
      expect(validateName('J', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })

    it('acepta nombre con 2 caracteres', () => {
      expect(validateName('Jo', 'El nombre')).toBeNull()
    })

    it('acepta nombre con longitud máxima (50 caracteres)', () => {
      const longName = 'a'.repeat(50)
      expect(validateName(longName, 'El nombre')).toBeNull()
    })

    it('devuelve error cuando supera 50 caracteres', () => {
      const tooLongName = 'a'.repeat(51)
      expect(validateName(tooLongName, 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })
  })

  describe('caracteres válidos', () => {
    it('acepta letras minúsculas', () => {
      expect(validateName('juan', 'El nombre')).toBeNull()
    })

    it('acepta letras mayúsculas', () => {
      expect(validateName('JUAN', 'El nombre')).toBeNull()
    })

    it('acepta letras con tilde', () => {
      expect(validateName('José', 'El nombre')).toBeNull()
      expect(validateName('María', 'El nombre')).toBeNull()
    })

    it('acepta ñ y Ñ', () => {
      expect(validateName('Muñoz', 'El apellido')).toBeNull()
      expect(validateName('NUÑEZ', 'El apellido')).toBeNull()
    })

    it('acepta nombres con espacios', () => {
      expect(validateName('Juan Carlos', 'El nombre')).toBeNull()
      expect(validateName('María José', 'El nombre')).toBeNull()
    })

    it('acepta nombres compuestos con múltiples espacios', () => {
      expect(validateName('Juan Carlos Alberto', 'El nombre')).toBeNull()
    })
  })

  describe('caracteres inválidos', () => {
    it('devuelve error cuando contiene números', () => {
      expect(validateName('Juan123', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })

    it('devuelve error cuando contiene caracteres especiales', () => {
      expect(validateName('Juan@', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
      expect(validateName('Juan#', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
      expect(validateName('Juan$', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })

    it('devuelve error cuando contiene guiones', () => {
      expect(validateName('Juan-Carlos', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })

    it('devuelve error cuando contiene guión bajo', () => {
      expect(validateName('Juan_Carlos', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })

    it('devuelve error cuando contiene puntos', () => {
      expect(validateName('Juan.Carlos', 'El nombre')).toBe(
        'El nombre no es válido. Solo se permiten letras y espacios. (2-50 caracteres)',
      )
    })
  })

  describe('casos de uso reales', () => {
    it('acepta nombres comunes en español', () => {
      expect(validateName('José', 'El nombre')).toBeNull()
      expect(validateName('María', 'El nombre')).toBeNull()
      expect(validateName('Carlos', 'El nombre')).toBeNull()
      expect(validateName('Ana', 'El nombre')).toBeNull()
    })

    it('acepta apellidos comunes en español', () => {
      expect(validateName('García', 'El apellido')).toBeNull()
      expect(validateName('Rodríguez', 'El apellido')).toBeNull()
      expect(validateName('Hernández', 'El apellido')).toBeNull()
      expect(validateName('López', 'El apellido')).toBeNull()
    })

    it('acepta nombres compuestos comunes', () => {
      expect(validateName('Juan Pablo', 'El nombre')).toBeNull()
      expect(validateName('María José', 'El nombre')).toBeNull()
      expect(validateName('Ana María', 'El nombre')).toBeNull()
    })
  })

  describe('espacios en blanco', () => {
    it('maneja correctamente espacios múltiples', () => {
      // El regex debería aceptar espacios entre palabras
      expect(validateName('Juan  Carlos', 'El nombre')).toBeNull()
    })

    it('solo espacios en blanco cuenta como vacío', () => {
      expect(validateName('   ', 'El nombre')).toBe('El nombre es requerido.')
    })
  })
})
