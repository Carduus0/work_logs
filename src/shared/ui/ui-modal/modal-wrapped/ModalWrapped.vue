<template>
  <NModal v-bind="getProps.other" v-model:show="modelShow" @close="onClose">
    <div class="modal-wrapped__body">
      <div class="modal-wrapped__header">
        <h5 v-if="title" class="modal-wrapped__header__title">{{ title }}</h5>
        <button class="modal-wrapped__header__close" @click="() => (modelShow = false)">
          <IconX width="14" height="14" />
        </button>
      </div>
      <slot />
    </div>
  </NModal>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { NModal } from 'naive-ui'

import type { TModalProps } from '../types'
import IconX from '@/shared/icons/components/IconX.vue'

const props = withDefaults(
  defineProps<
    TModalProps & {
      title?: string
    }
  >(),
  {
    show: false,
    closable: true,
    maskClosable: true,
    fullscreen: false,
    bordered: false
  }
)

const getProps = computed(() => {
  const { title, ...other } = props

  return {
    title,
    other
  }
})

const emit = defineEmits<{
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
