export const formatDate = (date: string | number | Date) => {
  const d = new Date(date)
  if (isNaN(d.getTime())) {
    console.error('Invalid date:', date)
    return ''
  }
  return d.toISOString().split('T')[0]
}
