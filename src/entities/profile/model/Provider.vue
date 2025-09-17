<template>
  <slot />
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { TProfileModel, useProfileModel } from './main'
import { MODEL_NAME } from './consts'

defineOptions({
  name: 'ProfileProvider'
})
const props = withDefaults(
  defineProps<{
    name?: string
    model?: TProfileModel
  }>(),
  {
    name: MODEL_NAME
  }
)

const model = props.model || useProfileModel()

provide(props.name, model)
</script>
