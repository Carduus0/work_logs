<template>
  <slot />
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { TAuthModel, useAuthModel } from './main'
import { MODEL_NAME } from './consts'

defineOptions({
  name: 'AuthProvider'
})
const props = withDefaults(
  defineProps<{
    name?: string
    model?: TAuthModel
  }>(),
  {
    name: MODEL_NAME
  }
)

const model = props.model || useAuthModel()

provide(props.name, model)
</script>
