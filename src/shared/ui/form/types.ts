export interface TFormField {
  defaultValue: unknown;
  type: TFormFieldTypes;
  validationRules?: Record<string, { validator: (value: unknown) => boolean | Promise<boolean>; message: string }>;
  placeholder?: string;
  label?: string;
}

export interface TFormProps {
  [key: string]: TFormField;
}

export enum TFormFieldTypes {
  INPUT = 'input',
  PASSWORD = 'password',
  TEXTAREA = 'textarea',
  SELECT = 'select',
}
