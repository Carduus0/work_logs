import { reactive, computed, unref, watch } from 'vue';
import useVuelidate, { ValidationRule } from '@vuelidate/core';
import deepClone from 'just-clone';
import { TField } from '@/shared/types';

type FormData = Record<string, string | number | boolean | File | Blob | null | undefined>;

interface UseFormProps {
  fields: TField[];
  data?: FormData;
  composeFormData?: (formData: FormData) => Record<string, never>;
  beforeValidate?: () => Promise<boolean> | boolean;
  populate?: (data: FormData) => void;
}

export function useForm({ fields, data = {}, composeFormData, beforeValidate, populate }: UseFormProps) {
  const formData = reactive<FormData>(
    Object.fromEntries(
      fields.map(field => [field.name, data[field.name] ?? field.value ?? ''])
    )
  );

  const validationSchema = computed(() => {
    const schema: Record<string, Record<string, ValidationRule<string | number | boolean | File | Blob>>> = {};

    fields.forEach(field => {
      if (field.rules) {
        schema[field.name] = Object.entries(field.rules).reduce(
          (validators, [ruleKey, rule]) => {
            validators[ruleKey] = rule.validator as ValidationRule<string | number | boolean | File | Blob>;
            return validators;
          },
          {} as Record<string, ValidationRule<string | number | boolean | File | Blob>>
        );
      }
    });

    return schema;
  });

  const $v = useVuelidate(validationSchema, { fields: formData });

  const validationErrors = computed(() => {
    const errors: Record<string, { invalid: boolean; message: string | null }> = {};

    fields.forEach(field => {
      const fieldValidation = unref($v)?.fields?.[field.name];
      if (!errors[field.name]) errors[field.name] = { invalid: false, message: null };

      if (!fieldValidation?.$dirty || fieldValidation.$pending) return;

      if (fieldValidation.$invalid) {
        errors[field.name].invalid = true;
        errors[field.name].message =
          field.rules?.[Object.keys(field.rules)[0]]?.message || 'Неверное значение';
      }
    });

    return errors;
  });

  const _populate = (data: FormData) => {
    fields.forEach(field => {
      const val = data?.[field.name];
      if (val !== undefined) formData[field.name] = val;
    });
  };

  const _validate = async () => {
    const v = unref($v);
    v.$reset();
    v.$touch();
    return !v?.fields?.$error;
  };

  const emitData = () => {
    return composeFormData ? composeFormData(formData) : deepClone(formData);
  };

  const _doSubmit = async () => {
    if (beforeValidate) {
      const next = await beforeValidate();
      if (!next) return;
    }

    const isValid = await _validate();
    if (!isValid) return;

    return emitData();
  };

  const submit = async () => {
    try {
      return await _doSubmit();
    } catch (e) {
      console.error('Error during form submission', e);
    }
  };

  const populateForm = populate || _populate;

  watch(
    () => fields,
    newFields => {
      newFields.forEach(field => {
        if (formData[field.name] !== field.value) {
          formData[field.name] = field.value;
        }
      });
    },
    { deep: true, immediate: true }
  );

  return {
    $v,
    validationErrors,
    formData,
    submit,
    populate: populateForm,
  };
}
