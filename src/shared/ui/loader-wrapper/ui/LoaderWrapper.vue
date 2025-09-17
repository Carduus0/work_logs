<template>
  <div class="container">
    <slot
      v-bind="{
        loadStarted,
        onTileLoaded,
        loadingEnded
      }"
    />
    <!-- loader-indicator -->
    <loader-indicator
      v-show="isLoading"
      :with-progress="withProgress"
      :progress="loadingProgress"
    />
  </div>
</template>

<script setup lang="ts">
import { LoaderIndicator } from './loader-indicator/'
import { useLoading } from '../composables/useLoading'

// ======================= //
//          Props          //
// ======================= //
const props = withDefaults(
  defineProps<{ withProgress: boolean; withDebounce: boolean }>(),
  {
    withProgress: false,
    withDebounce: false
  }
)

const { isLoading, loadingProgress, loadStarted, onTileLoaded, loadingEnded } =
  useLoading({ withDebounce: props.withDebounce })
</script>
<style lang="scss" scoped>
@use './styles';
</style>
