export const convertObjToFormData = ({
  payload
}: {
  payload: Record<string, number | string | null | Blob | File | Record<string, unknown>>
}): FormData | null => {
  const arr = Object.keys(payload)
  if (arr.length === 0) return null

  const formData = new FormData()
  Object.keys(payload).forEach(key => {
    const value = payload[key]

    if (value === null || value === undefined) {
      return
    }
    if (value instanceof Blob || value instanceof File) {
      formData.append(key, value, value instanceof File ? value.name : value.type)
    } else if (typeof value === 'object') {
      formData.append(key, JSON.stringify(value))
    } else {
      formData.append(key, value?.toString())
    }
  })

  return formData
}
