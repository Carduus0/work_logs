<template>
  <n-breadcrumb class="breadcrumb">
    <slot />
  </n-breadcrumb>
</template>
<script setup lang="ts">
import { provide } from 'vue'
import { usePreviousRoute } from '@/shared/composibles'

const { lastRoute } = usePreviousRoute()

provide('previousRoute', lastRoute)
</script>
