<template>
  <div class="tabs">
    <div class="tabs__header">
      <button
        v-for="tab in props.config"
        :key="tab.path"
        :class="['tabs__button', { active: isActive(tab.path) }]"
        @click="navigateTo(tab.path)"
      >
        {{ tab.name }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { TTabProps } from './types'
import { useRouter, useRoute } from 'vue-router'

const props = defineProps<{
  config: TTabProps[]
}>()

const router = useRouter()
const route = useRoute()

const navigateTo = (name: string) => {
  if (name !== route.name) {
    router.push({ name })
  }
}

const isActive = (path: string) => route.path === path
</script>

<style scoped lang="scss">
.tabs {
  &__header {
    display: flex;
    gap: 16px;
    padding-bottom: 8px;
  }

  &__button {
    background: none;
    border: none;
    padding: 8px 16px;
    cursor: pointer;
    font-size: 16px;

    &.active {
      font-weight: bold;
      border-bottom: 2px solid #007aff;
    }
  }
}
</style>
