<template>
  <div class="container" :class="{ collapsed }">
    <div class="tree-structure-header" @click="collapsed = !collapsed">
      <slot name="tree-structure-header">tree structure header !overlay </slot>
    </div>

    <div class="main-header">
      <slot name="main-header">main header</slot>
    </div>

    <div class="tree-structure-body">
      <slot name="tree-structure-body">tree structure body </slot>
    </div>

    <div class="main-body">
      <slot name="main-body">main body</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const collapsed = ref(false)
</script>

<style scoped lang="scss">
.container {
  outline: red solid 5px;

  width: 100%;

  display: grid;
  grid-template-rows: 70px 1fr;
  grid-template-columns: 360px 1fr;

  &.collapsed {
    grid-template-columns: 152px 1fr;

    .tree-structure-body {
      width: 0px;
    }

    .main-body {
      width: 100%;
    }
  }
}

.tree-structure-header {
  background: lightgreen;
}
.tree-structure-body {
  background: lightblue;
}
.main-header {
  background: lightyellow;
}
.main-body {
  background: pink;
}
</style>
