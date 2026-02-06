/* Constatnts */

// Documents
export { DOCUMENT_TYPES } from './constants/documentsTypes.constants.ts'
export { MAX_FILE_SIZE, ALLOWED_FILE_TYPES } from './constants/documentsTypes.constants.ts'

// Steps
export { FORM_STEPS } from './constants/formSteps-constants.ts'

// Options
export { GENDER_OPTIONS } from './constants/genderOprtion.constants.ts'

// Regex Patterns
export {
  EMAIL_REGEX,
  PHONE_REGEX,
  POSTAL_CODE_REGEX,
  NAME_REGEX,
  PASSWORD_REGEX,
} from './constants/regex.constants.ts'

/* Validators */

// Age
export { validateAge } from './validators/validateAge.validators.ts'

// Documents
export { validateDocument } from './validators/validateDocument.validator.ts'
export { validateDocumentNumber } from './validators/validateDocumentNumber.validator.ts'
export { validateDocuments } from './validators/validateDocuments.validator.ts'
export { validateTotalDocumentSize } from './validators/validateTotalDocumentSize.validator.ts'

// Email
export { validateEmail } from './validators/validateEmail.validator.ts'

// Name
export { validateName } from './validators/validateName.validator.ts'

// Password
export { validatePassword } from './validators/validatePassword.validator.ts'
export { validatePasswordMatch } from './validators/validatePasswordMatch.validator.ts'

// Phone
export { validatePhone } from './validators/validatePhone.validator.ts'

// Postal Code
export { validatePostalCode } from './validators/validatePostalCode.validator.ts'

// Required Field
export { validateRequired } from './validators/validateRequired.validator.ts'

/* Helpers */

// Calculate age
export { calculateAge } from './helpers/calculateAge.helper.ts'

// File to base64
export { fileToBase64 } from './helpers/fileToBase64.helper.ts'

// Format date
export { formatDate } from './helpers/formatDate.helper.ts'

// Format file size
export { formatFileSize } from './helpers/formatFileSize.helper.ts'

// Max age
export { getMaxDate } from './helpers/getMaxDate.helper.ts'

// Format bytes
export { formatBytes } from './helpers/formatBytes.helper.ts'

// Country phone code
export { getCountryPhoneCode } from './helpers/getCountryPhoneCode.helper.ts'
