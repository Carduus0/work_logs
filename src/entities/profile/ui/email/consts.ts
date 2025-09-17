import { required, email } from '@vuelidate/validators'
import { TField } from '@/shared/types'

export const TITLE = 'Email'

export const fields: TField[] = [
  {
    name: 'email',
    type: 'text',
    value: '',
    readonly: true
  }
]

export const fieldsModal: TField[] = [
  {
    name: 'email',
    label: 'Email Address',
    type: 'text',
    value: '',
    rules: {
      required: { validator: required, message: 'Email is required' },
      email: { validator: email, message: 'Invalid email address' }
    }
  }
]
