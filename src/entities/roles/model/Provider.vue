<template>
  <div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { TRolesModel, useRolesModel } from './main'
import { MODEL_NAME } from './consts'

defineOptions({
  name: 'RolesProvider'
})
const props = withDefaults(
  defineProps<{
    name?: string
    model?: TRolesModel
  }>(),
  {
    name: MODEL_NAME
  }
)

const model = props.model || useRolesModel()

provide(props.name, model)
</script>
