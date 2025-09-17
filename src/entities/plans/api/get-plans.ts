import { injectApiService, TApiService } from '@/shared/utils/api'
import { TPlan } from '../model/types'
import { API, GET_PLAN_REQUEST_ID } from '../model/consts'

export class PlansInfoEndPoints {
  private _apiService: TApiService

  public constructor() {
    this._apiService = injectApiService()
  }

  public async fetchPlan(floorId: number): Promise<TPlan | null> {
    const { data } = await this._apiService.get(API.GET_PLAN(floorId), {
      id: GET_PLAN_REQUEST_ID
    })

    return data || null
  }
}
