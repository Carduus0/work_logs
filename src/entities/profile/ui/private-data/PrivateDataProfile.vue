<template>
  <Card :title="TITLE">
    <DynamicForm :fields="fields" :data="getData" title-btn="Изменить" />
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
  const name = profile.getName()?.value || null
  const surname = profile.getSurname()?.value || null
  if (name || surname) {
    return {
      name,
      surname
    }
  }
  return null
})
</script>
