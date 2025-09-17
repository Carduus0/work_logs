<template>
  <slot />
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { TDashboardsModel, useDashboardsModel } from './main'
import { MODEL_NAME } from './consts'

defineOptions({
  name: 'DashboardsProvider'
})

const props = withDefaults(
  defineProps<{
    name?: string
    model?: TDashboardsModel
  }>(),
  {
    name: MODEL_NAME
  }
)

const model = props.model || useDashboardsModel()

// Предоставляем экземпляр Pinia Store
provide(props.name, model)
</script>
