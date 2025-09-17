import { ValidationRule } from '@vuelidate/core'

type SelectOption = {
  value: string | number
  label: string
}

export type TField<T = string | number | boolean | File | Blob> = {
  name: string;
  label?: string;
  type: 'text' | 'number' | 'select' | 'checkbox' | 'password' | 'upload';
  options?: SelectOption[];
  value?: T;
  rules?: { [key: string]: { validator: ValidationRule<T>; message: string } };
  readonly?: boolean;
  class?: string;
  multiple?: boolean;
  accept?: string;
  max?: number;
};
