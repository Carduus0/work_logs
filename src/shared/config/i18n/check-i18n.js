import ru from './locales/ru.json' with { type: 'json' }
import en from './locales/en.json' with { type: 'json' }

// Рекурсивная проверка структуры
function compareStructures(obj1, obj2, prefix = '') {
  const keys1 = Object.keys(obj1)
  const keys2 = Object.keys(obj2)

  keys1.forEach(key => {
    const path = prefix ? `${prefix}.${key}` : key
    if (!keys2.includes(key)) {
      console.error(`Ключ "${path}" есть в первом объекте, но отсутствует во втором`)
    } else if (typeof obj1[key] === 'object' && obj1[key] !== null) {
      compareStructures(obj1[key], obj2[key], path)
    }
  })

  keys2.forEach(key => {
    const path = prefix ? `${prefix}.${key}` : key
    if (!keys1.includes(key)) {
      console.error(`Ключ "${path}" есть во втором объекте, но отсутствует в первом`)
    }
  })
}

// Сравнение ru и en
compareStructures(ru, en)
