import { defineStore } from 'pinia'
import { MODEL_NAME } from './consts'
import { TUser, IUsersRefs } from './types'

import { useApiRef } from '@/shared/utils/api'

import { createMethods } from './methods'
import { createGetters } from './getters'

export const useUsersModel = (name = MODEL_NAME) => {
  return defineStore(name, () => {
    const users = useApiRef<TUser[]>()

    const refs: IUsersRefs = {
      users
    }

    const methods = createMethods(refs)
    const getters = createGetters(refs)

    return {
      ...refs,
      ...methods,
      ...getters
    }
  })()
}

export type TUsersModel = ReturnType<typeof useUsersModel>
