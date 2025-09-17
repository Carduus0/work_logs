<template>
  <NModal v-bind="props" v-model:show="modelShow" @close="onClose">
    <slot />
  </NModal>
</template>

<script setup lang="ts">
import { NModal } from 'naive-ui'
import type { TModalProps } from '../types'
import { computed } from 'vue'

const props = withDefaults(defineProps<TModalProps>(), {
  show: false,
  closable: true,
  maskClosable: true,
  fullscreen: false,
  bordered: false
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'update:show', value: boolean): void
}>()

const modelShow = computed<boolean>({
  get: () => props.show,
  set: (value: boolean) => {
    emit('update:show', value)
  }
})

const onClose = () => {
  emit('close')
}
</script>
