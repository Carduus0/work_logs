<template>
  <div :class="['table-container', attrs.class]">
    <TableSkeleton v-if="props.loading" :loading="props.loading" :rows="rowsToShow" />

    <n-data-table
      v-else
      :columns="computedColumns"
      :data="data"
      :bordered="props.bordered"
      :scroll-x="scrollX"
      :scroll-y="scrollY"
      :row-key="props.rowKey"
      :loading="props.loading"
      v-bind="attrs"
      :on-update:sorter="onUpdateSorter"
    />

    <Pagination v-if="isPaginationVisible" v-model="tableModel.pagination" />
  </div>
</template>

<script setup lang="ts" generic="D extends Record<string, any>">
import { computed, useAttrs, h } from 'vue'
import TableSkeleton from './TableSkeleton.vue'
import type { TTableProps, TTableState, TDateTableColumns } from './types'
import type { DataTableColumn, DataTableSortState } from 'naive-ui'
import { Pagination } from '@/shared/ui/pagination'

const attrs = useAttrs()
const props = defineProps<TTableProps<D>>()
const slots = defineSlots()

const emits = defineEmits<{
  (e: 'update:sorting', payload: DataTableSortState): void
}>()

const tableModel = defineModel<TTableState<D>>({
  required: true
})

const isPaginationVisible = computed(() => Boolean(props.pagination))
const scrollX = computed(() =>
  ['string', 'number'].includes(typeof props.scrollX) ? props.scrollX : undefined
)
const scrollY = computed(() =>
  ['string', 'number'].includes(typeof props.scrollY) ? props.scrollY : undefined
)

const computedColumns = computed(
  () =>
    props.columns?.map(column => {
      const columnKey = column.key as string | undefined

      if (typeof columnKey === 'string' && slots[columnKey]) {
        column.render = (row: D) => h('div', {}, slots[columnKey]?.({ row }))
      }

      if (column.sorter) {
        column.sortOrder =
          tableModel.value?.sorting?.columnKey === columnKey
            ? tableModel.value.sorting.order === 'desc'
              ? 'descend'
              : 'ascend'
            : false
      }

      return column
    }) ?? []
)

const data = computed(() => props.data as D[])

const rowsToShow = computed(() => (props.data.length > 0 ? props.data.length : 5))

const onUpdateSorter = (payload: DataTableSortState) => {
  emits('update:sorting', payload)
}
</script>

<style scoped lang="scss">
@use './styles';
</style>
