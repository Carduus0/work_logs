<template>
  <div v-for="field in fields" :key="field.name" class="form-field">
    <n-form-item
      :label="field.label"
      :path="field.name"
      :validation-status="validationErrors?.[field.name]?.invalid ? 'error' : 'success'"
      :class="field?.class || ''"
    >
      <n-input
        v-if="field.type === 'text' || field.type === 'password'"
        v-model:value="formData[field.name]"
        :type="field.type"
        :placeholder="field.label"
        :readonly="field?.readonly || false"
        :loading="loading"
        :disabled="loading"
      />
      <n-input-number
        v-if="field.type === 'number'"
        :value="Number(formData[field.name])"
        :type="field.type"
        :placeholder="field.label"
        :readonly="field?.readonly || false"
        :loading="loading"
        :disabled="loading"
        :show-button="false"
        @update:value="(v: number) => (formData[field.name] = v)"
      />
      <n-select
        v-if="field.type === 'select'"
        v-model:value="formData[field.name]"
        :options="field.options"
        :placeholder="field.label"
        :readonly="field?.readonly || false"
        :validation-status="validationErrors?.[field.name]?.invalid ? 'error' : 'success'"
        :loading="loading"
        :disabled="loading"
      />
      <n-checkbox
        v-if="field.type === 'checkbox'"
        v-model:checked="formData[field.name]"
        :readonly="field?.readonly || false"
        :validation-status="validationErrors?.[field.name]?.invalid ? 'error' : 'success'"
        :loading="loading"
        :disabled="loading"
      >
        {{ field.label }}
      </n-checkbox>
      <UploadWrapper
        v-if="field.type === 'upload'"
        v-model:file-list="formData[field.name] as UploadFileInfo[] | string"
        :disabled="loading"
        :accept="field.accept"
        :max="field.max"
      />
    </n-form-item>
  </div>

  <UiBtn
    native-type="submit"
    :loading="loading"
    :disabled="loading"
    @click="handleSubmit"
    >{{ titleBtn }}</UiBtn
  >
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useForm } from '@/shared/composibles'
import { TField } from '@/shared/types'
import { UiBtn } from '@/shared/ui/ui-btn'
import { UploadWrapper } from '@/shared/ui/upload-wrapper'
import { UploadFileInfo } from 'naive-ui'

const props = defineProps<{
  fields: TField[]
  titleBtn: string
  data?: Record<string, string | number | boolean | File | Blob>
  loading?: boolean
}>()

const emit = defineEmits<{
  (
    event: 'submit',
    formData: Record<string, string | number | boolean | File | Blob | null | undefined>
  ): void
}>()

const { formData, submit, validationErrors, populate } = useForm({
  fields: props.fields,
  data: props.data ?? {}
})

const handleSubmit = async () => {
  const formDataToSubmit = await submit()
  if (formDataToSubmit) {
    emit('submit', formDataToSubmit)
  }
}

watch(
  () => props.data,
  newData => {
    if (newData) {
      populate(newData)
    }
  },
  {
    immediate: true
  }
)
</script>

<style scoped lang="scss">
.form-field {
  margin-bottom: 16px;
}
.form-field {
  :deep(.n-form-item-feedback-wrapper:empty) {
    display: none;
  }
  :deep(.n-input-number) {
    width: 100%;
  }
}
</style>
