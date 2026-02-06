import { computed, ref, reactive } from 'vue'
import type { FormData, ValidationResult } from '@/types'
import {
  validateAge,
  validateDocument,
  validateDocumentNumber,
  validateEmail,
  validateName,
  validatePassword,
  validatePasswordMatch,
  validatePhone,
  validatePostalCode,
  validateRequired,
  validateTotalDocumentSize,
} from '@/utils'

export const useFormValidation = (formData: FormData) => {
  const validations = reactive({
    step1: {} as Record<string, string>,
    step2: {} as Record<string, string>,
    step3: {} as Record<string, string>
  })

  const validateStep1 = (): boolean => {
    const stepErrors: Record<string, string> = {}

    // Name
    const firstNameError = validateName(formData.personal.firstName, 'El nombre')
    if (firstNameError) stepErrors.firstName = firstNameError

    // Middle Name (opcional, solo validar si tiene valor)
    if (formData.personal.middleName) {
      const middleNameError = validateName(formData.personal.middleName, 'El segundo nombre')
      if (middleNameError) stepErrors.middleName = middleNameError
    }

    // Last Name
    const lastNameError = validateName(formData.personal.lastName, 'El apellido')
    if (lastNameError) stepErrors.lastName = lastNameError

    // Birth Date
    const ageError = validateAge(formData.personal.birthDate)
    if (ageError) stepErrors.birthDate = ageError

    // Gender
    const genderError = validateRequired(formData.personal.gender, 'El género')
    if (genderError) stepErrors.gender = genderError

    // Country
    const countryError = validateRequired(formData.personal.country, 'El país')
    if (countryError) stepErrors.country = countryError

    // City
    const cityError = validateRequired(formData.personal.city, 'La ciudad')
    if (cityError) stepErrors.city = cityError

    // Document Type
    const docTypeError = validateRequired(formData.personal.documentType, 'El tipo de documento')
    if (docTypeError) stepErrors.documentType = docTypeError

    // Document Number
    if (formData.personal.documentType) {
      const docNumberError = validateDocumentNumber(formData.personal.documentType, formData.personal.documentNumber)
      if (docNumberError) stepErrors.documentNumber = docNumberError
    }

    // Front Document
    const docFrontError = validateDocument(formData.personal.documentFront, 'Frente del documento')
    if (docFrontError) stepErrors.documentFront = docFrontError

    // Back Document
    const docBackError = validateDocument(formData.personal.documentBack, 'Reverso del documento')
    if (docBackError) stepErrors.documentBack = docBackError

    // Total Document Size
    if (formData.personal.documentFront && formData.personal.documentBack) {
      const totalSizeError = validateTotalDocumentSize(formData.personal.documentFront, formData.personal.documentBack)
      if (totalSizeError) {
        stepErrors.documentTotal = totalSizeError
      }
    }

    validations.step1 = stepErrors
    return Object.keys(stepErrors).length === 0
  }

  const validateStep2 = (): boolean => {
    const stepErrors: Record<string, string> = {}

    // Email
    const emailError = validateEmail(formData.contact.email)
    if (emailError) stepErrors.email = emailError

    // Country Code
    const countryCodeError = validateRequired(formData.contact.countryCode, 'El código de país')
    if (countryCodeError) stepErrors.countryCode = countryCodeError

    // Mobile Phone
    const mobileError = validatePhone(formData.contact.mobilePhone)
    if (mobileError) stepErrors.mobilePhone = mobileError

    // Home Phone (opcional)
    if (formData.contact.homePhone) {
      const homeError = validatePhone(formData.contact.homePhone)
      if (homeError) stepErrors.homePhone = homeError
    }

    // Password
    const passwordError = validatePassword(formData.contact.password)
    if (passwordError) stepErrors.password = passwordError

    // Confirm Password
    const confirmError = validatePasswordMatch(formData.contact.password, formData.contact.confirmPassword)
    if (confirmError) stepErrors.confirmPassword = confirmError

    validations.step2 = stepErrors
    return Object.keys(stepErrors).length === 0
  }

  const validateStep3 = (): boolean => {
    const stepErrors: Record<string, string> = {}

    // Address
    const addressError = validateRequired(formData.address.address, 'La dirección')
    if (addressError) stepErrors.address = addressError

    // Postal Code
    const postalError = validatePostalCode(formData.address.postalCode)
    if (postalError) stepErrors.postalCode = postalError

    // Terms and Conditions
    if (!formData.address.termsAccepted) {
      stepErrors.termsAccepted = 'Debes aceptar los términos y condiciones'
    }

    validations.step3 = stepErrors
    return Object.keys(stepErrors).length === 0
  }

  return {
    validations,
    validateStep1,
    validateStep2,
    validateStep3
  }
}
