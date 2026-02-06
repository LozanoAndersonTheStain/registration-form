export const validateRequired = (value: unknown, fieldName: string): string | null => {
  if (!value || (typeof value === 'string' && !value.trim())) return `${fieldName} es requerido`;

  return null;
};
