<template>
  <div class="container">
    <TheHeader class="shifted-left">
      <template #header-logo
        ><UiLogo class="header__logo" @click="router.push('/')"
      /></template>
    </TheHeader>

    <main class="not-right">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
import { TheHeader } from '@/shared/ui/header'
import { UiLogo } from '@/shared/ui/logo'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>
<style scoped lang="scss">
@use '@/styles/general.scss';
@use './with-sidebar-header.scss';
</style>
<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
.shifted-left {
  height: $header-height;
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid #cdd0d6;
  background-color: #ffffff;
  top: 0;
  z-index: 0;
  box-sizing: border-box;
  padding-right: 24px;

  .header__logo {
    background-color: $color-primary-light-7;
    height: $header-height;
    width: $header-height;
    margin-left: 0px;
  }
}
</style>
