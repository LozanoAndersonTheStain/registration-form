/**
 * Obtiene el código telefónico de un país basado en su código ISO 3166-1 alpha-2
 */
export const getCountryPhoneCode = (countryCode: string): string => {
  const phoneCodes: Record<string, string> = {
    'AR': '+54',   // Argentina
    'BO': '+591',  // Bolivia
    'BR': '+55',   // Brasil
    'CL': '+56',   // Chile
    'CO': '+57',   // Colombia
    'EC': '+593',  // Ecuador
    'PY': '+595',  // Paraguay
    'PE': '+51',   // Perú
    'UY': '+598',  // Uruguay
    'VE': '+58',   // Venezuela
    'MX': '+52',   // México
    'CR': '+506',  // Costa Rica
    'PA': '+507',  // Panamá
    'GT': '+502',  // Guatemala
    'HN': '+504',  // Honduras
    'SV': '+503',  // El Salvador
    'NI': '+505',  // Nicaragua
    'CU': '+53',   // Cuba
    'DO': '+1',    // República Dominicana
    'PR': '+1',    // Puerto Rico
  }

  return phoneCodes[countryCode] || ''
}
