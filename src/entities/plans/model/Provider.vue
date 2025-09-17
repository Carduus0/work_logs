<template>
  <slot />
</template>

<script setup lang="ts">
import { provide, onMounted } from 'vue'
import { TPlansModel, usePlansModel } from './main'
import { MODEL_NAME } from './consts'

defineOptions({
  name: 'PlansProvider'
})
const props = withDefaults(
  defineProps<{
    name?: string
    model?: TPlansModel
  }>(),
  {
    name: MODEL_NAME
  }
)

const model = props.model || usePlansModel()

provide(props.name, model)
</script>
