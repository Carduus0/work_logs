<template>
  <div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { provide } from 'vue'
import { TUsersModel, useUsersModel } from './main'
import { MODEL_NAME } from './consts'

defineOptions({
  name: 'UsersProvider'
})
const props = withDefaults(
  defineProps<{
    name?: string
    model?: TUsersModel
  }>(),
  {
    name: MODEL_NAME
  }
)

const model = props.model || useUsersModel()

provide(props.name, model)
</script>
