export const formatDate = (date: string): string => {
  // Extraer solo la parte de fecha si viene con hora (ISO datetime)
  const datePart = date.split('T')[0]
  // Parsear manualmente para evitar problemas de zona horaria
  const [year, month, day] = !datePart ? [0, 0, 0] : datePart.split('-').map(Number)
  const paddedDay = String(day).padStart(2, '0')
  const paddedMonth = String(month).padStart(2, '0')

  return `${paddedDay}/${paddedMonth}/${year}`
}
