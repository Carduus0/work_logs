import { Reactive, computed } from 'vue'
import { TPaginationState } from './types'

export const getPaginationRequestParams = (pagination: Reactive<TPaginationState>) => {
  return computed(() => ({
    page: pagination.page,
    perPage: pagination.pageSize
  }))
}

export const getPaginationMaxPage = (pagination: Reactive<TPaginationState>) => {
  return computed(() => Math.ceil(pagination.itemCount / pagination.pageSize))
}

export const getPaginationPageData = <D>(
  pagination: Reactive<TPaginationState>,
  list: D[]
) => {
  return computed(() => {
    const { perPage, page } = getPaginationRequestParams(pagination).value
    const skip = (page - 1) * perPage

    return list.slice(skip, skip + perPage)
  })
}
