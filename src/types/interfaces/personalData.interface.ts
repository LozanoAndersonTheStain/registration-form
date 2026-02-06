export interface PersonalData {
  firstName: string
  middleName?: string
  lastName: string
  birthDate: string
  gender: string
  country: string
  city: string
  documentType: string
  documentNumber: string
  documentFront: File | null
  documentBack: File | null
}
