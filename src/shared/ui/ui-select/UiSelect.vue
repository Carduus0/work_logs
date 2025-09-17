<template>
  <n-select
    :value="value"
    :options="options"
    :readonly="readonly"
    :size="size"
    :type="type"
    :placeholder="placeholder"
    @update:value="(v: string) => emit('update:value', v)"
  />
</template>
<script setup lang="ts">
import type { SelectProps } from './types'

defineProps<SelectProps>()

const emit = defineEmits<{
  'update:value': [value: string]
}>()
</script>
