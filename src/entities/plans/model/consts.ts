export const MODEL_NAME = 'plansModel'

export const API = {
  PLANS_UPLOAD: '/plans/upload',
  GET_PLAN: (floorId: number) => `/plans/get_plan_and_coordinates/${floorId}`,
  GET_DEFECTS: (floorId: number) => `/plans/get_defects/${floorId}`,
  PLAN_DELETE: (floorId: number) => `/plans/delete/${floorId}`
}

export const PLANS_UPLOAD_REQUEST_ID = Symbol('plans-upload')
export const GET_PLAN_REQUEST_ID = Symbol('get-plan-request-id')
export const PLAN_DELETE_REQUEST_ID = Symbol('plan-delete')
