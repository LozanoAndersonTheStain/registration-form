import { computed, ref } from 'vue'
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

export const useFormValidation = () => {
  const errors = ref<Record<string, string>>({})

  const hasErrors = computed(() => Object.keys(errors.value).length > 0)

  const clearErrors = () => {
    errors.value = {}
  }

  const clearError = (field: string) => {
    delete errors.value[field]
  }

  const setError = (field: string, menssage: string) => {
    errors.value[field] = menssage
  }

  const validateStep1 = (data: FormData['personal']): ValidationResult => {
    const stepErrors: Record<string, string> = {}

    // Name
    const firstNameError = validateName(data.firstName, 'El nombre')
    if (firstNameError) stepErrors.firsName = firstNameError

    // Last Name
    const lastNameError = validateName(data.lastName, 'El apellido')
    if (lastNameError) stepErrors.lastName = lastNameError

    // Birth Date
    const ageError = validateAge(data.birthDate)
    if (ageError) stepErrors.birthDate = ageError

    // Gender
    const generError = validateRequired(data.gender, 'El género')
    if (generError) stepErrors.gender = generError

    // Document Type
    const docTypeError = validateRequired(data.documentType, 'El tipo de documento')
    if (docTypeError) stepErrors.documentType = docTypeError

    // Document Number
    if (data.documentType) {
      const docNumberError = validateDocumentNumber(data.documentType, data.documentNumber)
      if (docNumberError) stepErrors.documentNumber = docNumberError
    }

    // Front Document
    const docFrontError = validateDocument(data.documentFront, 'Frente del documento')
    if (docFrontError) stepErrors.documentFront = docFrontError

    // Back Document
    const docBackError = validateDocument(data.documentBack, 'Reverso del documento')
    if (docBackError) stepErrors.documentBack = docBackError

    // Total Document Size
    if (data.documentFront && data.documentBack) {
      const totalSizeError = validateTotalDocumentSize(data.documentFront, data.documentBack)
      if (totalSizeError) {
        stepErrors.documentTotal = totalSizeError
      }
    }

    errors.value = stepErrors

    return {
      isValid: Object.keys(stepErrors).length === 0,
      errors: stepErrors,
    }
  }

  const validateStep2 = (data: FormData['contact']): ValidationResult => {
    const stepErrors: Record<string, string> = {}

    // Email
    const emailError = validateEmail(data.email)
    if (emailError) stepErrors.email = emailError

    // Phone
    const phoneError = validatePhone(data.phone)
    if (phoneError) stepErrors.phone = phoneError

    // Password
    const passwordError = validatePassword(data.password)
    if (passwordError) stepErrors.password = passwordError

    // Confirm Password
    const confirmError = validatePasswordMatch(data.password, data.confirmPassword)
    if (confirmError) stepErrors.confirmPassword = confirmError

    errors.value = stepErrors

    return {
      isValid: Object.keys(stepErrors).length === 0,
      errors: stepErrors,
    }
  }

  const validateStep3 = (data: FormData['address']): ValidationResult => {
    const stepErrors: Record<string, string> = {}

    // Country
    const countryError = validateRequired(data.country, 'El país')
    if (countryError) stepErrors.country = countryError

    // City
    const cityError = validateRequired(data.city, 'La ciudad')
    if (cityError) stepErrors.city = cityError

    // Address
    const addressError = validateRequired(data.address, 'La dirección')
    if (addressError) stepErrors.address = addressError

    // Postal Code
    const postalError = validatePostalCode(data.postalCode)
    if (postalError) stepErrors.postalCode = postalError

    // Terms and Conditions
    if (!data.termsAccepted) {
      stepErrors.termsAccepted = 'Debes aceptar los términos y condiciones'
    }

    errors.value = stepErrors

    return {
      isValid: Object.keys(stepErrors).length === 0,
      errors: stepErrors,
    }
  }

  return {
    errors,
    hasErrors,
    clearErrors,
    clearError,
    setError,
    validateStep1,
    validateStep2,
    validateStep3,
  }
}
