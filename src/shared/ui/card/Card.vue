<template>
  <n-card v-bind="props" class="card" @close="onClose">
    <slot name="header" />
    <slot name="header-extra" />
    <slot name="cover" />
    <slot name="default" />
    <slot name="footer" />
    <slot name="action" />
  </n-card>
</template>
<script setup lang="ts">
import { CardProps } from './types'

const props = withDefaults(defineProps<CardProps>(), {
  hoverable: false,
  bordered: true,
  closable: false,
  embedded: false,
  tag: 'div',
  headerClass: 'card__header'
})

const emits = defineEmits<{
  (event: 'on-close'): void
}>()

const onClose = () => {
  if (props.closable) {
    emits('on-close')
  }
}
</script>
<style scoped lang="scss">
@use './styles';

::v-deep(.n-card-header .n-card-header__main) {
  font-size: 24px;
  font-weight: 700;
  line-height: 28px;
  color: #303133;
}
</style>
