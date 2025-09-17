<template>
  <n-upload
    list-type="image-card"
    :multiple="false"
    :max="1"
    :accept="accept"
    :disabled="disabled"
    :file-list="computedFileList"
    :before-upload="beforeUpload"
    @change="handleChange"
    @update:file-list="onUpdateFileList"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { UploadFileInfo } from 'naive-ui'
import { TUploadProps, TUploadEvents } from './types'

const props = defineProps<TUploadProps>()

const emit = defineEmits<TUploadEvents>()

const computedFileList = computed<Partial<UploadFileInfo>[]>(() => {
  if (typeof props.fileList === 'string') {
    return [
      {
        id: Date.now().toString(),
        name: 'Uploaded Image',
        url: props.fileList,
        status: 'finished'
      }
    ]
  }
  return props.fileList?.map(file => ({ ...file, status: 'finished' })) ?? []
})

const beforeUpload = () => computedFileList.value.length < 1

const handleChange = (payload: { file: UploadFileInfo; fileList: UploadFileInfo[] }) => {
  emit('update:fileList', payload.fileList.slice(-1))
}

const onUpdateFileList = (payload: UploadFileInfo[]) => {
  emit('update:fileList', payload.slice(-1))
}
</script>
