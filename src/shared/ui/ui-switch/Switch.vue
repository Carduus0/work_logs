<template>
  <n-switch v-bind="props" @update:value="v => emit('update:value', v)" />
</template>
<script setup lang="ts">
const props = defineProps<{
  value: boolean
}>()

const emit = defineEmits<{
  'update:value': [value: boolean]
}>()
</script>
<style>
.n-switch.n-switch--active .n-switch__rail {
  background-color: #409eff;
}
</style>
