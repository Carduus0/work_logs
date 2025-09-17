import { unref, computed, reactive } from 'vue'
import useVuelidate from '@vuelidate/core'
import { deepClone } from '@/utils'

export function useForm({
  schema, // Схема формы
  data = null, // Данные для заполнения формы
  composeFormData, // Функция для составления данных перед отправкой
  beforeValidate, // Логика до валидации
  populate // Кастомная логика для заполнения формы
}) {
  // Инициализация данных формы из схемы
  const fields = reactive(
    Object.fromEntries(
      Object.entries(schema).map(([key, field]) => [
        key,
        data?.[key] ?? field.defaultValue
      ])
    )
  )

  // Генерация схемы валидации для vuelidate
  const validationSchema = computed(() => {
    return Object.fromEntries(
      Object.entries(schema).map(([key, field]) => [key, field.validationRules || {}])
    )
  })

  const $v = useVuelidate(validationSchema, fields)

  // Вычисляемые ошибки
  const validationErrors = computed(() => {
    const errors = Object.keys(schema).reduce((allErrors, fieldName) => {
      const v = unref($v)
      if (!allErrors[fieldName]) allErrors[fieldName] = { invalid: false, message: null }
      if (!v[fieldName].$dirty || v[fieldName].$pending) return allErrors
      Object.entries(schema[fieldName]?.validationRules || {}).forEach(
        ([validatorName, rule]) => {
          if (!allErrors[fieldName].invalid && v[fieldName][validatorName].$invalid) {
            allErrors[fieldName].invalid = true
            allErrors[fieldName].message = rule.message
          }
        }
      )
      return allErrors
    }, {})
    return errors
  })

  // Логика для заполнения формы
  const _populate = (data: Record<string, unknown>) => {
    Object.keys(fields).forEach(field => {
      const value = data?.[field]
      if (value !== undefined) fields[field] = value
    })
  }

  // Валидация формы
  const _validate = async () => {
    const v = unref($v)
    v.$reset()
    v.$touch()
    return !v.$error
  }

  // Формирование данных для отправки
  const emitData = () => {
    return composeFormData ? composeFormData(fields) : deepClone(fields)
  }

  // Внутренняя логика отправки
  const _doSubmit = async () => {
    // Логика до валидации
    if (beforeValidate) {
      const next = await beforeValidate()
      if (!next) return
    }

    // Валидация
    const isValid = await _validate()
    if (!isValid) return

    // Возвращаем данные формы
    return emitData()
  }

  // Публичная функция отправки
  const submit = async () => {
    try {
      return await _doSubmit()
    } catch (e) {
      console.error('Ошибка отправки формы:', e)
    }
  }

  return {
    fields, // Поля формы
    $v, // Объект валидации
    validationErrors, // Ошибки валидации
    submit, // Метод отправки
    populate: populate || _populate // Метод заполнения формы
  }
}
