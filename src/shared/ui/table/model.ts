import { reactive } from 'vue'
import { usePaginationModel } from '@/shared/ui/pagination'
import { TActionConfig, TColumnConfig, TTableState, TTableStatePartial } from './types'

export const useCreateColumns = <D>(
  configs: TColumnConfig<D>[],
  action?: TActionConfig<D>
): TColumnConfig<D>[] => {
  const columns: TColumnConfig<D>[] = [...configs]

  if (action) {
    columns.push({
      key: 'actions',
      title: 'Действия',
      render: action.render
    })
  }

  return columns
}

export const useTableModel = <D extends Record<string, unknown>>({
  pagination: initilaPaginationState,
  ...initialState
}: TTableStatePartial<D> = {}) => {
  const pagination = usePaginationModel(initilaPaginationState)

  return reactive<TTableState<D>>({
    searching: '',
    selectedRow: '',
    filters: {},
    sorting: {},
    ...initialState,
    pagination
  })
}
