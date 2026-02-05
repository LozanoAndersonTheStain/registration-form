export interface PersonalData {
  firstName: string
  lastName: string
  birthDate: string
  gender: string
  documentType: string
  documentNumber: string
  documentFront: File | null
  documentBack: File | null
}
