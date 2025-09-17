<template>
  <component :is="currentLayout">
    <slot name="before-page"></slot>
    <router-view />
    <slot name="after-page"></slot>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ILayoutProps } from './types'

const props = defineProps<ILayoutProps>()

const currentLayout = computed(() => {
  return props.layouts[props.current as string]
})
</script>
