import { injectApiService, TApiService } from '@/shared/utils/api';
import { API } from '../model/consts';
import { TSavePlanResponse } from '../model/types';
export class PlansSaveEndpoints {
  private _apiService: TApiService;

  public constructor() {
    this._apiService = injectApiService();
  }

  public async savePlanAndMarkers(payload: FormData): Promise<TSavePlanResponse> {
    const { data } = await this._apiService.postForm(API.PLANS_UPLOAD, payload);
    return data;
  }
}
