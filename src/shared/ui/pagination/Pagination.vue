<template>
  <NPagination
    v-model:page="paginationModel.page"
    class="pagination"
    :page-size="paginationModel.pageSize"
    :item-count="paginationModel.itemCount"
    @update:page="handlePageChange"
  />
</template>
<script setup lang="ts">
// import {PAGE_SIZE_CHANGER_OPTIONS} from './consts'
import { TPaginationState } from './types'

const paginationModel = defineModel<TPaginationState>({
  required: true
})

const handlePageChange = (newPage: number) => {
  paginationModel.value.page = newPage
}
</script>
<style lang="scss" scoped>
@use './styles';
</style>
