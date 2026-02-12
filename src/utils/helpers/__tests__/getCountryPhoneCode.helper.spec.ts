import { describe, it, expect } from 'vitest'
import { getCountryPhoneCode } from '../getCountryPhoneCode.helper'

describe('getCountryPhoneCode', () => {
  describe('países sudamericanos', () => {
    it('retorna código de Argentina', () => {
      expect(getCountryPhoneCode('AR')).toBe('+54')
    })

    it('retorna código de Bolivia', () => {
      expect(getCountryPhoneCode('BO')).toBe('+591')
    })

    it('retorna código de Brasil', () => {
      expect(getCountryPhoneCode('BR')).toBe('+55')
    })

    it('retorna código de Chile', () => {
      expect(getCountryPhoneCode('CL')).toBe('+56')
    })

    it('retorna código de Colombia', () => {
      expect(getCountryPhoneCode('CO')).toBe('+57')
    })

    it('retorna código de Ecuador', () => {
      expect(getCountryPhoneCode('EC')).toBe('+593')
    })

    it('retorna código de Paraguay', () => {
      expect(getCountryPhoneCode('PY')).toBe('+595')
    })

    it('retorna código de Perú', () => {
      expect(getCountryPhoneCode('PE')).toBe('+51')
    })

    it('retorna código de Uruguay', () => {
      expect(getCountryPhoneCode('UY')).toBe('+598')
    })

    it('retorna código de Venezuela', () => {
      expect(getCountryPhoneCode('VE')).toBe('+58')
    })
  })

  describe('países centroamericanos', () => {
    it('retorna código de México', () => {
      expect(getCountryPhoneCode('MX')).toBe('+52')
    })

    it('retorna código de Costa Rica', () => {
      expect(getCountryPhoneCode('CR')).toBe('+506')
    })

    it('retorna código de Panamá', () => {
      expect(getCountryPhoneCode('PA')).toBe('+507')
    })

    it('retorna código de Guatemala', () => {
      expect(getCountryPhoneCode('GT')).toBe('+502')
    })

    it('retorna código de Honduras', () => {
      expect(getCountryPhoneCode('HN')).toBe('+504')
    })

    it('retorna código de El Salvador', () => {
      expect(getCountryPhoneCode('SV')).toBe('+503')
    })

    it('retorna código de Nicaragua', () => {
      expect(getCountryPhoneCode('NI')).toBe('+505')
    })
  })

  describe('países caribeños', () => {
    it('retorna código de Cuba', () => {
      expect(getCountryPhoneCode('CU')).toBe('+53')
    })

    it('retorna código de República Dominicana', () => {
      expect(getCountryPhoneCode('DO')).toBe('+1')
    })

    it('retorna código de Puerto Rico', () => {
      expect(getCountryPhoneCode('PR')).toBe('+1')
    })
  })

  describe('códigos no encontrados', () => {
    it('retorna string vacío para código desconocido', () => {
      expect(getCountryPhoneCode('XX')).toBe('')
    })

    it('retorna string vacío para código en minúsculas', () => {
      expect(getCountryPhoneCode('co')).toBe('')
    })

    it('retorna string vacío para código inválido', () => {
      expect(getCountryPhoneCode('123')).toBe('')
    })

    it('retorna string vacío para string vacío', () => {
      expect(getCountryPhoneCode('')).toBe('')
    })
  })

  describe('sensibilidad a mayúsculas', () => {
    it('es sensible a mayúsculas (requiere uppercase)', () => {
      expect(getCountryPhoneCode('co')).toBe('')
      expect(getCountryPhoneCode('CO')).toBe('+57')
    })

    it('no acepta códigos en minúsculas', () => {
      expect(getCountryPhoneCode('mx')).toBe('')
      expect(getCountryPhoneCode('MX')).toBe('+52')
    })
  })

  describe('casos de uso reales', () => {
    it('obtiene código para formulario de registro colombiano', () => {
      const code = getCountryPhoneCode('CO')
      expect(code).toBe('+57')
      expect(code.startsWith('+')).toBe(true)
    })

    it('obtiene código para formulario de registro mexicano', () => {
      const code = getCountryPhoneCode('MX')
      expect(code).toBe('+52')
    })

    it('maneja países con mismo código telefónico', () => {
      expect(getCountryPhoneCode('DO')).toBe('+1')
      expect(getCountryPhoneCode('PR')).toBe('+1')
    })
  })

  describe('formato de códigos', () => {
    it('todos los códigos comienzan con +', () => {
      const countries = ['CO', 'MX', 'AR', 'BR', 'CL']
      countries.forEach((country) => {
        const code = getCountryPhoneCode(country)
        expect(code.startsWith('+')).toBe(true)
      })
    })

    it('códigos tienen longitud variable', () => {
      expect(getCountryPhoneCode('DO').length).toBe(2) // +1
      expect(getCountryPhoneCode('PE').length).toBe(3) // +51
      expect(getCountryPhoneCode('CO').length).toBe(3) // +57
      expect(getCountryPhoneCode('BO').length).toBe(4) // +591
    })
  })
})
