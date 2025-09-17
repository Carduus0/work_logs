<template>
  <Card :title="TITLE">
    <DynamicForm
      :fields="fields"
      :data="getData"
      title-btn="Изменить email"
      @submit="onSubmit"
    />
  </Card>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { injectProfile } from '@/entities/profile/model'
import { Card } from '@/shared/ui/card'
import { DynamicForm } from '@/shared/ui/dynamic-form'
import { fields, TITLE } from './consts'

const profile = injectProfile()

const getData = computed(() => {
  const email = profile?.getEmail()?.value || null
  if (email) {
    return {
      email
    }
  }
  return null
})

const onSubmit = () => {
  console.log('onSubmit')
}
</script>
