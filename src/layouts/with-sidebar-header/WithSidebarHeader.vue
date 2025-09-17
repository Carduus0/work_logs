<template>
  <div class="container">
    <!-- Сайдбар слева -->
    <SidebarPermanent sidebar-class="sidebar" />

    <!-- Шапка -->
    <TheHeader class="header" />

    <!-- Основной контент -->
    <main class="right">
      <slot></slot>
    </main>
  </div>
</template>

<script setup lang="ts">
import { TheHeader } from '@/shared/ui/header'
import { SidebarPermanent } from '@/shared/ui/sidebar-permanent'
import { useBreadcrumbData } from '@/shared/composibles/useBreadcrumbData'
import { onMounted } from 'vue'
const { loadTreeData } = useBreadcrumbData()

defineOptions({
  name: 'WithSidebarHeader'
})

onMounted(async () => {
  await loadTreeData()
})
</script>
<style lang="scss">
@use '@/styles/general.scss';
@use './with-sidebar-header.scss';
</style>
