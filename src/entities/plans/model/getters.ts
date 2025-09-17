import { computed } from 'vue';
import { IPlansRefs, TFilteredPlan, TPlanState } from './types';

const getPlan =
  ({ plan }: IPlansRefs) =>
    () =>
      computed(() => plan?.data || null)

const getPlanLoading =
  ({ plan }: IPlansRefs) =>
    () =>
      computed(() => plan.loading || !plan.initialized)

const getFloorPlanData =
  ({ plan }: IPlansRefs) =>
    () =>
      computed<TPlanState>(() => ({
        planWidth: plan?.data?.planWidth || null,
        planHeight: plan?.data?.planHeight || null,
        planUrl: plan?.data?.planUrl || null,
        rooms: plan?.data?.rooms || []
      }))

export const createPlansGetters = (refs: IPlansRefs) => ({
  getPlan: getPlan(refs),
  getPlanLoading: getPlanLoading(refs),
  getFloorPlanData: getFloorPlanData(refs)
})
