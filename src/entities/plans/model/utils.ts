import { inject } from 'vue'

import { MODEL_NAME } from './consts'
import { TPlansModel } from './main'
import { TPlanPayload } from './types';

export const injectPlans = (name = MODEL_NAME) => {
  const plans = inject<TPlansModel>(name)

  if (!plans) {
    throw new Error("Plans model isn't injected!")
  }

  return plans
}

export const preparePlanData = (payload: TPlanPayload): FormData => {
  const formData = new FormData();
  formData.append('floorId', payload.floorId.toString());
  formData.append('planPicture', payload.planPicture);
  formData.append('coordinates', JSON.stringify(payload.coordinates));
  formData.append('planWidth', payload.planWidth.toString());
  formData.append('planHeight', payload.planHeight.toString());

  if (payload.repeatFloors) {
    formData.append('repeatFloors', JSON.stringify(payload.repeatFloors));
  }

  return formData;
};
