<template>
  <div class="layout--public">
    <slot></slot>
  </div>
</template>
<script setup lang="ts">
defineOptions({
  name: 'LayoutPublic'
})
</script>
<style scoped lang="scss">
@use 'styles';
</style>
