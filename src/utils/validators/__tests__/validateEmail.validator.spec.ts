import { describe, it, expect } from 'vitest'
import { validateEmail } from '../validateEmail.validator'

describe('validateEmail', () => {
  it('devuelve error cuando el email está vacío', () => {
    expect(validateEmail('')).toBe('El correo electrónico es requerido')
  })

  it('devuelve error cuando el email no tiene @', () => {
    expect(validateEmail('invalidemail.com')).toBe('El correo electrónico no es válido')
  })

  it('devuelve error cuando el email no tiene dominio', () => {
    expect(validateEmail('test@')).toBe('El correo electrónico no es válido')
  })

  it('devuelve error cuando el email no tiene nombre de usuario', () => {
    expect(validateEmail('@domain.com')).toBe('El correo electrónico no es válido')
  })

  it('devuelve error cuando el email tiene espacios', () => {
    expect(validateEmail('test @domain.com')).toBe('El correo electrónico no es válido')
  })

  it('devuelve error cuando el email no tiene extensión', () => {
    expect(validateEmail('test@domain')).toBe('El correo electrónico no es válido')
  })

  it('acepta email válido simple', () => {
    expect(validateEmail('test@example.com')).toBeNull()
  })

  it('acepta email con números', () => {
    expect(validateEmail('user123@example.com')).toBeNull()
  })

  it('acepta email con puntos', () => {
    expect(validateEmail('first.last@example.com')).toBeNull()
  })

  it('acepta email con guiones', () => {
    expect(validateEmail('user-name@example.com')).toBeNull()
  })

  it('acepta email con guión bajo', () => {
    expect(validateEmail('user_name@example.com')).toBeNull()
  })

  it('acepta email con subdominios', () => {
    expect(validateEmail('user@mail.example.com')).toBeNull()
  })

  it('acepta email con extensión larga', () => {
    expect(validateEmail('user@example.museum')).toBeNull()
  })
})
