import {FunctionArgs, useDebounceFn, useThrottleFn} from '@vueuse/core'

const leadingDebouncedFn = (f: FunctionArgs<any[], void>, ms: number) => useThrottleFn(
  f,
  ms,
  false,
  true
)

export const debounce = useDebounceFn
export const leadingDebounce = leadingDebouncedFn
