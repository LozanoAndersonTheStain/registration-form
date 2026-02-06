import { reactive } from 'vue'
import type { FormData } from '../types'

const initialFormData: FormData = {
  personal: {
    firstName: '',
    middleName: '',
    lastName: '',
    birthDate: '',
    gender: '',
    country: '',
    city: '',
    documentType: '',
    documentNumber: '',
    documentBack: null,
    documentFront: null,
  },
  contact: {
    email: '',
    countryCode: '',
    mobilePhone: '',
    homePhone: '',
    password: '',
    confirmPassword: '',
  },
  address: {
    address: '',
    postalCode: '',
    termsAccepted: false,
  },
}

// Estado global reactivo
const formData = reactive<FormData>(JSON.parse(JSON.stringify(initialFormData)))

export const useFormData = () => {
  const resetForm = () => {
    Object.assign(formData, JSON.parse(JSON.stringify(initialFormData)))
  }

  const getFormData = () => formData

  const updatePersonalData = (data: Partial<FormData['personal']>) => {
    Object.assign(formData.personal, data)
  }

  const updateContactData = (data: Partial<FormData['contact']>) => {
    Object.assign(formData.contact, data)
  }

  const updateAddressData = (data: Partial<FormData['address']>) => {
    Object.assign(formData.address, data)
  }

  return {
    formData,
    resetForm,
    getFormData,
    updatePersonalData,
    updateContactData,
    updateAddressData,
  }
}
