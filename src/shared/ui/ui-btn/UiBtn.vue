<template>
  <n-button
    v-bind="props"
    :disabled="props.disabled"
    :loading="props.loading"
    :type="props.type"
    @click="onClick"
  >
    <template #icon>
      <slot name="icon" />
    </template>
    <slot name="default" />
  </n-button>
</template>

<script setup lang="ts">
import type { UiBtnProps } from './types'

const props = withDefaults(defineProps<UiBtnProps>(), {
  type: 'default',
  disabled: false,
  loading: false
})

const emit = defineEmits<{
  (e: 'click'): void
}>()

const onClick = () => {
  emit('click')
}
</script>
