import { defineStore } from 'pinia'
import { MODEL_NAME } from './consts'
import { TRole, TRolePermission, IRolesRefs } from './types'

import { useApiRef } from '@/shared/utils/api'

import { createMethods } from './methods'
import { createGetters } from './getters'

export const useRolesModel = (name = MODEL_NAME) => {
  return defineStore(name, () => {
    const roles = useApiRef<TRole[]>()
    const rolePermissions = useApiRef<TRolePermission[]>()

    const refs: IRolesRefs = {
      roles,
      rolePermissions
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

export type TRolesModel = ReturnType<typeof useRolesModel>
