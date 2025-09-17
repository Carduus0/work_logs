import { defineStore } from 'pinia'

import { createAuthMethods } from './methods'
import { createAuthGetters } from './getters'
import { MODEL_NAME } from './consts'
import { IAuthRefs } from './types'
import { useApiRef } from '@/shared/utils/api'

export const useAuthModel = (name = MODEL_NAME) =>
  defineStore(name, () => {
    const auth = useApiRef(false)

    const refs: IAuthRefs = {
      auth
    }

    const methods = createAuthMethods(refs)
    const getters = createAuthGetters(refs)

    return {
      ...refs,
      ...methods,
      ...getters
    }
  })()

export type TAuthModel = ReturnType<typeof useAuthModel>
