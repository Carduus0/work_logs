import { defineStore } from 'pinia'
import { MODEL_NAME } from './consts'
import { useApiRef } from '@/shared/utils/api'
import { TDashboardsList, IDashboardsRefs } from './types'
import { createDashboardsMethods } from './methods'
import { createDashboardsGetters } from './getters'

export const useDashboardsModel = (name = MODEL_NAME) =>
  defineStore(name, () => {
    const dashboardsList = useApiRef<TDashboardsList>()

    const refs: IDashboardsRefs = {
      dashboardsList
    }

    const methods = createDashboardsMethods(refs)
    const getters = createDashboardsGetters(refs)

    return {
      ...refs,
      ...methods,
      ...getters
    }
  })()

export type TDashboardsModel = ReturnType<typeof useDashboardsModel>
