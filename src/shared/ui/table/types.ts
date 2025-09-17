import type { DataTableColumns, DataTableProps, DataTableBaseColumn } from 'naive-ui'
import { h } from 'vue'
import { TPaginationState } from '@/shared/ui/pagination'
export type TDateTableColumns<D> = DataTableColumns<D>

export type TColumnConfig<D> = DataTableBaseColumn<D>

export type TActionConfig<D> = {
  render?: (row: D) => ReturnType<typeof h>
}

export type TTableProps<D> = {
  columns: TColumnConfig<D>[]
  data: D[]
  bordered: boolean
  action?: TActionConfig<D>
  loading?: boolean
  rowKey?: string | ((record: D) => string | number)
  pagination?: boolean | object
  scrollX?: string | number
  scrollY?: string | number
} & /* @vue-ignore */ DataTableProps

export type TSelectedRow<S extends Record<string, unknown>> = string | number | S

export type TTableSortingItem<D extends Record<string, unknown>> = Partial<{
  columnKey: TSelectedRow<D>
  order: 'asc' | 'desc'
}>

export type TTableSorting<D extends Record<string, unknown>> = TTableSortingItem<D>

export type TTableState<D extends Record<string, unknown>> = {
  searching: string
  selectedRow: TSelectedRow<D>
  filters: Record<string, (TSelectedRow<D> | boolean)[] | null>
  sorting: TTableSorting<D>
  pagination: TPaginationState
}

export type TTableStatePartial<D extends Record<string, unknown>> = Partial<
  Omit<TTableState<D>, 'pagination'>
> & {
  pagination?: Partial<TTableState<D>['pagination']>
}
