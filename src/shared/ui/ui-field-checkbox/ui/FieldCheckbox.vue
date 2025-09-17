<template>
  <n-checkbox
    v-bind="{
      ...naiveProps,
      checked: undefined
    }"
    :checked="checked"
    @update:checked="v => $emit('update:checked', v)"
  />
</template>
<script setup lang="ts">
import { FieldCheckboxProps } from './types'
defineProps<FieldCheckboxProps>()
</script>
