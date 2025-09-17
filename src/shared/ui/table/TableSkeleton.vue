<template>
  <n-skeleton v-if="loading" :rows="rows" class="table-skeleton">
    <slot />
  </n-skeleton>
</template>

<script setup lang="ts">
import { NSkeleton } from 'naive-ui'

defineProps<{
  loading: boolean
  rows: number
}>()
</script>

<style scoped lang="scss">
.table-skeleton {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}
</style>
