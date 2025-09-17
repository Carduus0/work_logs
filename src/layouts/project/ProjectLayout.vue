<template>
  <!-- <WithSidebarHeader> -->
  <ProjectLayoutWidget>
    <slot />
  </ProjectLayoutWidget>
  <!-- </WithSidebarHeader> -->
</template>

<script setup lang="ts">
import { WithSidebarHeader } from '../with-sidebar-header/'
import { ProjectLayoutWidget } from '@/widgets/project-layout-widget'

defineOptions({
  name: 'ProjectLayout'
})
</script>

<style lang="scss"></style>
