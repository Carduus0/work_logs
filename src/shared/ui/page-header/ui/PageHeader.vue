<template>
  <n-card :title="title" />
</template>
<script setup lang="ts">
import type { PageHeaderProps } from './types'

defineProps<PageHeaderProps>()
</script>
