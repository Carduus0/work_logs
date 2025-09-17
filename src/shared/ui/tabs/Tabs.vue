<template>
  <n-tabs v-bind="props">
    <slot />
  </n-tabs>
</template>
<script setup lang="ts">
import { TTabProps } from './types'

const props = defineProps<TTabProps>()
</script>
