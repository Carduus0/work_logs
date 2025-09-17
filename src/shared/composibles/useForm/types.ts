import { ComputedRef } from 'vue';
import { ValidationArgs, ValidationRule, ValidationResult } from '@vuelidate/core';

// Тип поля схемы формы
export type FormField<T = unknown> = {
  defaultValue: T;
  validationRules?: Record<
    string,
    {
      validator: ValidationRule | ValidationArgs;
      message: string;
    }
  >;
};

// Тип схемы формы
export type FormSchema<T extends Record<string, unknown>> = {
  [K in keyof T]: FormField<T[K]>;
};

// Типы параметров `useForm`
export interface UseFormOptions<T extends Record<string, unknown>> {
  schema: FormSchema<T>; // Схема формы
  data?: Partial<T>; // Начальные данные формы
  composeFormData?: (fields: T) => unknown; // Кастомная функция составления данных
  beforeValidate?: () => Promise<boolean> | boolean; // Логика перед валидацией
  populate?: (data: Partial<T>) => void; // Кастомная логика заполнения формы
}
