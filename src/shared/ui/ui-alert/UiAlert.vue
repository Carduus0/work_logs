<template>
  <n-alert :type="type" :title="title">
    <slot />
  </n-alert>
</template>
<script setup lang="ts">
import type { UiAlertProps } from './types'

withDefaults(defineProps<UiAlertProps>(), {
  type: 'default'
})
</script>
