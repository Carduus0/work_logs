import { TApiRef } from '@/shared/utils/api'
import { ref } from 'vue';
export type TPlan = {
  floorId: number
  buildingId: number
  sectionId: number
  name: string
  floorH: number | null
  planPath: string | null
  planUrl: string | null
  isMarked: boolean
  planWidth: number | null
  planHeight: number | null
  createdAt: string
  rooms: TMarker[]
}

export type TFormData = {
  projectPicture: File | null
  imageWidth: number;
  imageHeight: number;
}

export type TPlanPayload = {// TSavePlanPayload
  floorId: number
  coordinates: TMarker[]
  planPicture: File
  planWidth: number
  planHeight: number
  repeatFloors?: number[];
}

export type TFilteredPlan = Pick<TPlan, 'planWidth' | 'planHeight' | 'planUrl' | 'rooms'>

export type TMarker = {
  roomCenterX: number;
  roomCenterY: number;
  roomId?: number;
  monitoringStarted?: boolean;
}

export type TSendMarker = {
  roomCenterX: number;
  roomCenterY: number;
  coordType: 'analytical' | 'nonAnalytical';
};

export type TPlanState = {//PlanData
  planUrl: string | null;
  planWidth: number | null;
  planHeight: number | null;
  rooms: TMarker[];
  // displayMode: 'defects' | 'shooting';
}

export type TPlanSubmission = Omit<TPlanState, 'rooms'> & {
  coordinates: TSendMarker[];
};


export type TDeletePlanResponse = {
  message: string;
};

export interface IPlansRefs {
  plan: TApiRef<TPlan>;
  savePlanResult: TApiRef<TSavePlanResponse>;
  deletePlanResult: TApiRef<TDeletePlanResponse>;
  state: TPlanState;
}

export type TSavePlanResponse = {
  success: boolean;
  message: string;
};
//------------------------
export type TImageData = {
  projectPicture: File | null
  projectPictureBase64: string | null;
  imageWidth: number;
  imageHeight: number
}
