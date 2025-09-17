<template>
  <ModalWrapped v-bind="getProps.other" @update:show="emit('update:show', $event)">
    <p class="modal-confirm__description">{{ description }}</p>
    <div class="modal-confirm__buttons">
      <UiBtn
        v-if="cancelTitle"
        class="modal-confirm__button modal-confirm__button--white"
        @click="emit('update:show', false)"
        >{{ cancelTitle }}</UiBtn
      >
      <UiBtn
        v-if="okTitle"
        class="modal-confirm__button modal-confirm__button--red"
        @click="emit('confirm')"
        >{{ okTitle }}</UiBtn
      >
    </div>
  </ModalWrapped>
</template>
<script setup lang="ts">
import { computed } from 'vue'

import type { TModalProps } from '../types'

import { UiBtn } from '@/shared/ui/ui-btn'
import { ModalWrapped } from '../modal-wrapped'

const props = withDefaults(
  defineProps<
    TModalProps & {
      okTitle?: string
      cancelTitle?: string
      description?: string
      title?: string
    }
  >(),
  {
    okTitle: 'Выйти',
    cancelTitle: 'Отмена',
    description: 'Подтверите выход',
    title: 'Вы действительно хотите выйти?'
  }
)

const getProps = computed(() => {
  const { okTitle, cancelTitle, description, ...other } = props

  return {
    okTitle,
    cancelTitle,
    description,
    other
  }
})

const emit = defineEmits<{
  (e: 'confirm'): void
  (e: 'update:show', value: boolean): void
}>()

const modelShow = computed<boolean>({
  get: () => props.show,
  set: (value: boolean) => {
    emit('update:show', value)
  }
})

const onClose = () => {
  emit('update:show', false)
}
</script>
<style lang="scss" scoped>
@use './styles';
</style>
