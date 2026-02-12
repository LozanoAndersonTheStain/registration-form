import { describe, it, expect, beforeEach } from 'vitest'
import { useFormData } from '../useFormData.composable'

describe('useFormData', () => {
  let composable: ReturnType<typeof useFormData>

  beforeEach(() => {
    composable = useFormData()
    composable.resetForm()
  })

  describe('initialización', () => {
    it('inicia con datos vacíos de personal', () => {
      const { formData } = composable

      expect(formData.personal.firstName).toBe('')
      expect(formData.personal.lastName).toBe('')
      expect(formData.personal.birthDate).toBe('')
      expect(formData.personal.gender).toBe('')
      expect(formData.personal.country).toBe('')
      expect(formData.personal.city).toBe('')
    })

    it('inicia con datos vacíos de contacto', () => {
      const { formData } = composable

      expect(formData.contact.email).toBe('')
      expect(formData.contact.mobilePhone).toBe('')
      expect(formData.contact.password).toBe('')
      expect(formData.contact.confirmPassword).toBe('')
    })

    it('inicia con datos vacíos de dirección', () => {
      const { formData } = composable

      expect(formData.address.address).toBe('')
      expect(formData.address.postalCode).toBe('')
      expect(formData.address.termsAccepted).toBe(false)
    })
  })

  describe('getFormData', () => {
    it('retorna el objeto completo de datos del formulario', () => {
      const data = composable.getFormData()

      expect(data).toHaveProperty('personal')
      expect(data).toHaveProperty('contact')
      expect(data).toHaveProperty('address')
    })

    it('retorna la referencia reactiva del formulario', () => {
      const data1 = composable.getFormData()
      const data2 = composable.getFormData()

      expect(data1).toBe(data2)
    })
  })

  describe('updatePersonalData', () => {
    it('actualiza el nombre', () => {
      composable.updatePersonalData({ firstName: 'Juan' })

      expect(composable.formData.personal.firstName).toBe('Juan')
    })

    it('actualiza múltiples campos a la vez', () => {
      composable.updatePersonalData({
        firstName: 'Juan',
        lastName: 'Pérez',
        gender: 'M',
      })

      expect(composable.formData.personal.firstName).toBe('Juan')
      expect(composable.formData.personal.lastName).toBe('Pérez')
      expect(composable.formData.personal.gender).toBe('M')
    })

    it('no afecta otros campos no especificados', () => {
      composable.updatePersonalData({ firstName: 'Juan' })

      expect(composable.formData.personal.lastName).toBe('')
      expect(composable.formData.personal.birthDate).toBe('')
    })

    it('puede actualizar el país y ciudad', () => {
      composable.updatePersonalData({
        country: 'CO',
        city: 'Bogotá',
      })

      expect(composable.formData.personal.country).toBe('CO')
      expect(composable.formData.personal.city).toBe('Bogotá')
    })

    it('puede actualizar tipo y número de documento', () => {
      composable.updatePersonalData({
        documentType: 'cc',
        documentNumber: '1234567890',
      })

      expect(composable.formData.personal.documentType).toBe('cc')
      expect(composable.formData.personal.documentNumber).toBe('1234567890')
    })
  })

  describe('updateContactData', () => {
    it('actualiza el email', () => {
      composable.updateContactData({ email: 'test@example.com' })

      expect(composable.formData.contact.email).toBe('test@example.com')
    })

    it('actualiza el teléfono móvil', () => {
      composable.updateContactData({ mobilePhone: '3001234567' })

      expect(composable.formData.contact.mobilePhone).toBe('3001234567')
    })

    it('actualiza múltiples campos de contacto', () => {
      composable.updateContactData({
        email: 'test@example.com',
        countryCode: '+57',
        mobilePhone: '3001234567',
      })

      expect(composable.formData.contact.email).toBe('test@example.com')
      expect(composable.formData.contact.countryCode).toBe('+57')
      expect(composable.formData.contact.mobilePhone).toBe('3001234567')
    })

    it('actualiza las contraseñas', () => {
      composable.updateContactData({
        password: 'Password123!',
        confirmPassword: 'Password123!',
      })

      expect(composable.formData.contact.password).toBe('Password123!')
      expect(composable.formData.contact.confirmPassword).toBe('Password123!')
    })
  })

  describe('updateAddressData', () => {
    it('actualiza la dirección', () => {
      composable.updateAddressData({ address: 'Calle 123 #45-67' })

      expect(composable.formData.address.address).toBe('Calle 123 #45-67')
    })

    it('actualiza el código postal', () => {
      composable.updateAddressData({ postalCode: '11001' })

      expect(composable.formData.address.postalCode).toBe('11001')
    })

    it('actualiza la aceptación de términos', () => {
      composable.updateAddressData({ termsAccepted: true })

      expect(composable.formData.address.termsAccepted).toBe(true)
    })

    it('actualiza todos los campos de dirección', () => {
      composable.updateAddressData({
        address: 'Calle 123 #45-67',
        postalCode: '11001',
        termsAccepted: true,
      })

      expect(composable.formData.address.address).toBe('Calle 123 #45-67')
      expect(composable.formData.address.postalCode).toBe('11001')
      expect(composable.formData.address.termsAccepted).toBe(true)
    })
  })

  describe('resetForm', () => {
    it('limpia todos los datos personales', () => {
      composable.updatePersonalData({
        firstName: 'Juan',
        lastName: 'Pérez',
        birthDate: '1990-01-01',
      })

      composable.resetForm()

      expect(composable.formData.personal.firstName).toBe('')
      expect(composable.formData.personal.lastName).toBe('')
      expect(composable.formData.personal.birthDate).toBe('')
    })

    it('limpia todos los datos de contacto', () => {
      composable.updateContactData({
        email: 'test@example.com',
        mobilePhone: '3001234567',
        password: 'Password123!',
      })

      composable.resetForm()

      expect(composable.formData.contact.email).toBe('')
      expect(composable.formData.contact.mobilePhone).toBe('')
      expect(composable.formData.contact.password).toBe('')
    })

    it('limpia todos los datos de dirección', () => {
      composable.updateAddressData({
        address: 'Calle 123',
        postalCode: '11001',
        termsAccepted: true,
      })

      composable.resetForm()

      expect(composable.formData.address.address).toBe('')
      expect(composable.formData.address.postalCode).toBe('')
      expect(composable.formData.address.termsAccepted).toBe(false)
    })

    it('limpia los archivos de documentos', () => {
      const mockFile = new File(['content'], 'test.jpg', { type: 'image/jpeg' })

      composable.updatePersonalData({
        documentFront: mockFile,
        documentBack: mockFile,
      })

      composable.resetForm()

      expect(composable.formData.personal.documentFront).toBeNull()
      expect(composable.formData.personal.documentBack).toBeNull()
    })
  })

  describe('reactividad', () => {
    it('mantiene la reactividad después de actualizaciones', () => {
      const initialData = composable.formData

      composable.updatePersonalData({ firstName: 'Juan' })

      expect(initialData.personal.firstName).toBe('Juan')
    })

    it('las actualizaciones son inmediatas', () => {
      composable.updatePersonalData({ firstName: 'Juan' })
      expect(composable.formData.personal.firstName).toBe('Juan')

      composable.updatePersonalData({ firstName: 'Pedro' })
      expect(composable.formData.personal.firstName).toBe('Pedro')
    })
  })

  describe('casos de uso completos', () => {
    it('permite completar el paso 1 (datos personales)', () => {
      composable.updatePersonalData({
        firstName: 'Juan',
        middleName: 'Carlos',
        lastName: 'Pérez',
        birthDate: '1990-01-01',
        gender: 'M',
        country: 'CO',
        city: 'Bogotá',
        documentType: 'cc',
        documentNumber: '1234567890',
      })

      expect(composable.formData.personal.firstName).toBe('Juan')
      expect(composable.formData.personal.country).toBe('CO')
      expect(composable.formData.personal.documentType).toBe('cc')
    })

    it('permite completar el paso 2 (datos de contacto)', () => {
      composable.updateContactData({
        email: 'juan.perez@example.com',
        countryCode: '+57',
        mobilePhone: '3001234567',
        homePhone: '6011234567',
        password: 'Password123!',
        confirmPassword: 'Password123!',
      })

      expect(composable.formData.contact.email).toBe('juan.perez@example.com')
      expect(composable.formData.contact.password).toBe('Password123!')
    })

    it('permite completar el paso 3 (dirección)', () => {
      composable.updateAddressData({
        address: 'Calle 123 #45-67',
        postalCode: '11001',
        termsAccepted: true,
      })

      expect(composable.formData.address.termsAccepted).toBe(true)
      expect(composable.formData.address.postalCode).toBe('11001')
    })
  })
})
