<template>
  <component
    :is="getComponent"
    v-bind="getProps.other"
    @update:show="emit('update:show', $event)"
    @confirm="emit('confirm')"
  >
    <template #header>
      <slot name="header" />
    </template>
    <template #default>
      <slot name="default" />
    </template>

    <template #footer>
      <slot name="footer" />
    </template>
  </component>
</template>

<script setup lang="ts">
import { ModalConfirm } from './modal-confirm'
import { ModalSidebar } from './modal-sidebar'
import { ModalDefault } from './modal-default'
import { ModalWrapped } from './modal-wrapped'
import type { TModalType, TModalProps } from './types'
import { computed } from 'vue'

const props = withDefaults(defineProps<TModalType & TModalProps>(), {
  show: false,
  closable: true,
  maskClosable: true,
  fullscreen: false,
  bordered: false
})

const emit = defineEmits<{
  (event: 'confirm'): void
  (event: 'update:show', value: boolean): void
}>()

const getProps = computed(() => {
  const { type, ...other } = props

  return {
    type,
    other
  }
})

const getComponent = computed(() => {
  switch (getProps.value.type) {
    case 'wrapped':
      return ModalWrapped
    case 'default':
      return ModalDefault
    case 'confirm':
      return ModalConfirm
    case 'sidebar':
      return ModalSidebar
    default:
      return ModalDefault
  }
})
</script>
