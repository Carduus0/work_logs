import { bindRequestToRef } from '@/shared/utils/api';
import { PlansInfoEndPoints } from '../api';
import { PlansDefectEndPoints } from '../api/get-defects';
import { PlansSaveEndpoints } from '../api/save-plan';
import { preparePlanData } from './utils';
import { PlansDeleteEndpoints } from '../api/delete-plan';
import { IPlansRefs, TMarker, TPlan, TPlanPayload } from './types';

const fetchPlan = ({ plan }: IPlansRefs) => {
  const plansInfoEndPoints = new PlansInfoEndPoints();

  return bindRequestToRef((floorId: number) => {
    return plansInfoEndPoints.fetchPlan(floorId);
  }, plan);
};

// const fetchDefects = ({ plan }: IPlansRefs) => {
//   const plansDefectEndPoints = new PlansDefectEndPoints();

//   return bindRequestToRef(async (floorId: number) => {
//     return plansDefectEndPoints.fetchDefects(floorId);
//   }, plan);
// };
const fetchDefects = () => {
  const plansDefectEndPoints = new PlansDefectEndPoints();

  return (async (floorId: number) => {
    return plansDefectEndPoints.fetchDefects(floorId);
  });
};

const savePlanAndMarkers = ({ savePlanResult }: IPlansRefs) => {
  const plansSaveEndpoints = new PlansSaveEndpoints();

  return bindRequestToRef(async (payload: TPlanPayload) => {
    const formData = preparePlanData(payload);
    return plansSaveEndpoints.savePlanAndMarkers(formData);
  }, savePlanResult);
};

const deletePlan = ({ deletePlanResult }: IPlansRefs) => {
  const plansDeleteEndpoints = new PlansDeleteEndpoints();

  return bindRequestToRef(async (floorId: number) => {
    return plansDeleteEndpoints.deletePlan(floorId);
  }, deletePlanResult);
};

const setPlan = ({ plan }: IPlansRefs) => (data: TPlan) => {
  if (!plan.data) return;

  plan.data.planUrl = data.planUrl;
  plan.data.planWidth = data.planWidth;
  plan.data.planHeight = data.planHeight;

  if (data.rooms) {
    plan.data.rooms = data.rooms.map(room => {
      const existingRoom = plan.data!.rooms.find(r => r.roomId === room.roomId);
      return {
        ...room,
        monitoringStarted: existingRoom?.monitoringStarted ?? false
      };
    });
  }
};


export const createPlansMethods = (refs: IPlansRefs) => ({
  fetchPlan: fetchPlan(refs),
  //fetchDefects: fetchDefects(refs),
  fetchDefects: fetchDefects(),
  savePlanAndMarkers: savePlanAndMarkers(refs),
  deletePlan: deletePlan(refs),
  setPlan: setPlan(refs)
});
