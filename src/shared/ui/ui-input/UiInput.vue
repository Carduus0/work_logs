<template>
  <n-input
    :value="value"
    :size="size"
    :type="type"
    :placeholder="placeholder"
    @update:value="(v: string) => emit('update:value', v)"
  >
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData || {}" />
    </template>
  </n-input>
</template>
<script setup lang="ts">
import type { InputProps } from './types'

defineProps<InputProps>()

const emit = defineEmits<{
  'update:value': [value: string]
}>()
</script>
