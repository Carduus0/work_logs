import { required } from '@vuelidate/validators'
import { TField } from '@/shared/types'

export const TITLE = 'Личные данные'

export const fields: TField[] = [
  {
    name: 'surname',
    label: 'Фамилия',
    type: 'text',
    value: '',
    readonly: true
  },
  {
    name: 'name',
    label: 'Имя',
    type: 'text',
    value: '',
    readonly: true
  },
  {
    name: 'patronym',
    label: 'Отчество',
    type: 'text',
    value: '',
    readonly: true
  }
]

export const fieldsModal: TField[] = [
  {
    name: 'surname',
    label: 'Фамилия',
    type: 'text',
    value: '',
    rules: {
      required: { validator: required, message: 'Email is required' }
    }
  },
  {
    name: 'name',
    label: 'Имя',
    type: 'text',
    value: '',
    rules: {
      required: { validator: required, message: 'Email is required' }
    }
  },
  {
    name: 'patronym',
    label: 'Отчество',
    type: 'text',
    value: ''
  }
]
