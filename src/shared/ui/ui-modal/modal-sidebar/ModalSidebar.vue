<template>
  <NModal v-bind="props" v-model:show="modelShow" @close="onClose">
    <div class="modal-sidebar__content-wrapper">
      <div class="modal-sidebar__content">
        <div class="modal-sidebar__header">
          <h5 v-if="title" class="modal-sidebar__header__title">{{ title }}</h5>
          <button class="modal-sidebar__header__close" @click="() => (modelShow = false)">
            <IconX width="14" height="14" />
          </button>
        </div>
        <slot />
      </div>
    </div>
  </NModal>
</template>

<script setup lang="ts">
import { NModal } from 'naive-ui'
import type { TModalProps } from '../types'
import { computed } from 'vue'
import IconX from '@/shared/icons/components/IconX.vue'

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
<style lang="scss" scoped>
@use './styles';
</style>
