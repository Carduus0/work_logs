<template>
  <n-tooltip
    :trigger="trigger"
    :placement="placement"
    :style="tooltipStyle"
    :arrow-style="arrowStyle"
  >
    <template #trigger>
      <slot name="trigger"></slot>
    </template>
    <div :style="contentStyle">
      <slot></slot>
    </div>
  </n-tooltip>
</template>

<script setup lang="ts">
import { NTooltip } from 'naive-ui'
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    trigger?: 'hover' | 'click' | 'focus' | 'manual'
    placement?:
      | 'top'
      | 'bottom'
      | 'left'
      | 'right'
      | 'top-start'
      | 'top-end'
      | 'bottom-start'
      | 'bottom-end'
      | 'left-start'
      | 'left-end'
      | 'right-start'
      | 'right-end'
    maxWidth?: string
    background?: string
    color?: string
    padding?: string
    borderRadius?: string
    boxShadow?: string
    fontFamily?: string
    fontSize?: string
    fontStyle?: string
    fontWeight?: string | number
  }>(),
  {
    trigger: 'hover',
    placement: 'top',
    maxWidth: '300px',
    background: '#ffffff',
    color: '#000000',
    padding: '8px',
    borderRadius: '4px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    fontStyle: 'normal',
    fontWeight: 400
  }
)

const tooltipStyle = computed(() => ({
  maxWidth: props.maxWidth,
  background: props.background,
  color: props.color,
  padding: props.padding,
  borderRadius: props.borderRadius,
  boxShadow: props.boxShadow,
  fontFamily: props.fontFamily,
  fontSize: props.fontSize,
  fontStyle: props.fontStyle,
  fontWeight: props.fontWeight
}))

const arrowStyle = computed(() => ({
  backgroundColor: props.background
}))

const contentStyle = computed(() => ({
  color: props.color,
  padding: props.padding,
  background: props.background,
  borderRadius: props.borderRadius
}))
</script>
