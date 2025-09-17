<template>
  <div class="loading-overlay">
    <p v-if="withProgress">Загрузка: {{ progressFormatted }}</p>
    <p v-else>Загрузка...</p>
  </div>
</template>

<script setup lang="ts">
import { computed, defineProps } from 'vue'

// ======================= //
//          Props          //
// ======================= //
const props = withDefaults(defineProps<{ progress: number; withProgress: boolean }>(), {
  progress: 0,
  withProgress: false
})

// ======================= //
//        Variables        //
// ======================= //
const progressFormatted = computed(() => `${Math.round(props.progress)}%`)
</script>

<style lang="scss" scoped>
@use './styles';
</style>
