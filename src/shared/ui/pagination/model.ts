import { reactive } from 'vue'
import { DEFAULT_PAGINATION_STATE } from './consts'
import { TPaginationState } from './types'

export const usePaginationModel = (initialState: Partial<TPaginationState> = {}) => {
  return reactive<TPaginationState>({
    ...DEFAULT_PAGINATION_STATE,
    ...initialState
  })
}
