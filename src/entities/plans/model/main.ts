import { defineStore } from 'pinia'
import { MODEL_NAME } from './consts'
import { useApiRef } from '@/shared/utils/api'
import { IPlansRefs, TPlan, TSavePlanResponse, TDeletePlanResponse } from './types'
import { createPlansMethods } from './methods'
import { createPlansGetters } from './getters'

export const usePlansModel = (name = MODEL_NAME) =>
  defineStore(name, () => {
    const plan = useApiRef<TPlan>()
    const savePlanResult = useApiRef<TSavePlanResponse>();
    const deletePlanResult = useApiRef<TDeletePlanResponse>();

    const refs: IPlansRefs = {
      plan,
      deletePlanResult,
      savePlanResult,
    }

    const methods = createPlansMethods(refs)
    const getters = createPlansGetters(refs)

    return {
      ...refs,
      ...methods,
      ...getters
    }
  })()

export type TPlansModel = ReturnType<typeof usePlansModel>
