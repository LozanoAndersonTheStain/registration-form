const isLeapYear = (year: number): boolean => {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

export const getMaxDate = (): string => {
  const today = new Date()
  // Usar métodos UTC para evitar problemas de zona horaria
  const year = today.getUTCFullYear() - 18
  const month = today.getUTCMonth() + 1
  let day = today.getUTCDate()

  // Manejar caso especial: Feb 29 en año bisiesto -> año no bisiesto
  if (month === 2 && day === 29 && !isLeapYear(year)) {
    day = 28
  }

  const paddedMonth = String(month).padStart(2, '0')
  const paddedDay = String(day).padStart(2, '0')

  return `${year}-${paddedMonth}-${paddedDay}`
}
