<template>
  <n-form-item
    :label="label"
    :path="name"
    :validation-status="invalid ? 'error' : 'success'"
    :class="classS || ''"
  >
    <slot />
  </n-form-item>
</template>
<script setup lang="ts">
defineProps<{
  label: string
  name?: string
  invalid?: boolean
  classS?: string
}>()
</script>
<style scoped lang="scss">
:deep(.n-form-item-feedback-wrapper:empty) {
  display: none;
}
</style>
