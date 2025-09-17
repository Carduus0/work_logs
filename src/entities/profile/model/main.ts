import { defineStore } from 'pinia'

import { createProfileMethods } from './methods'
import { createProfileGetters } from './getters'
import { MODEL_NAME } from './consts'
import { IProfileRefs, TProfile } from './types'
import { useApiRef } from '@/shared/utils/api'

export const useProfileModel = (name = MODEL_NAME) =>
  defineStore(name, () => {
    const profile = useApiRef<TProfile | null>(null)

    const refs: IProfileRefs = {
      profile
    }

    const methods = createProfileMethods(refs)
    const getters = createProfileGetters(refs)

    return {
      ...refs,
      ...methods,
      ...getters
    }
  })()

export type TProfileModel = ReturnType<typeof useProfileModel>
