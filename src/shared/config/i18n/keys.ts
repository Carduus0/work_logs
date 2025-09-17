// достаточно ru
import ru from './locales/ru.json'

// Рекурсивная функция для извлечения ключей
function extractKeys(obj: Record<string, any>, prefix = ''): Record<string, any> {
  return Object.keys(obj).reduce((acc, key) => {
    const newKey = prefix ? `${prefix}.${key}` : key
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      acc[key] = extractKeys(obj[key], newKey)
    } else {
      acc[key] = newKey
    }
    return acc
  }, {} as Record<string, any>)
}

// Генерация ключей на основе ru.json
export const keys = extractKeys(ru)
export type I18nKeys = keyof typeof keys
